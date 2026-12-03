import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  GHErrorSchema,
  JobIdSchema,
  MatrixRequestSchema,
  MatrixResponseSchema,
  SymmetricalMatrixRequestSchema,
  VehicleProfileIdSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const matrixHandler = new Hono()
  .get(
    '/matrix',
    describeRoute({
      description:
        'With this Matrix Endpoint you submit the points and parameters via URL parameters and is the most convenient\nas it works out-of-the-box in the browser. If possible you should\nprefer using the [POST Matrix Endpoint](#operation/postMatrix) that avoids problems with many locations\nand can also gzip the **request**. (Note, that all endpoints return gzipped responses).\n',
      operationId: 'getMatrix',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MatrixResponseSchema)) },
          },
          description: 'Matrix API response',
          headers: {
            'X-RateLimit-Credits': {
              description:
                'The credit costs for this request. Note it could be a decimal and even negative number, e.g. when an async request failed.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Your current daily credit limit.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'Your remaining credits until the reset.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description:
                'The number of seconds that you have to wait before a reset of the credit count is done.',
              schema: { type: 'integer' },
            },
          },
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GHErrorSchema)) } },
          description: 'Unexpected Error',
        },
      },
      summary: 'GET Matrix Endpoint',
      tags: ['Matrix API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          point: Type.Optional(Type.Array(Type.String())),
          from_point: Type.Optional(Type.Array(Type.String())),
          to_point: Type.Optional(Type.Array(Type.String())),
          point_hint: Type.Optional(Type.Array(Type.String())),
          from_point_hint: Type.Optional(Type.Array(Type.String())),
          to_point_hint: Type.Optional(Type.Array(Type.String())),
          snap_prevention: Type.Optional(Type.Array(Type.String())),
          curbside: Type.Optional(
            Type.Array(
              Type.Union([Type.Literal('any'), Type.Literal('right'), Type.Literal('left')]),
            ),
          ),
          from_curbside: Type.Optional(
            Type.Array(
              Type.Union([Type.Literal('any'), Type.Literal('right'), Type.Literal('left')]),
            ),
          ),
          to_curbside: Type.Optional(
            Type.Array(
              Type.Union([Type.Literal('any'), Type.Literal('right'), Type.Literal('left')]),
            ),
          ),
          out_array: Type.Optional(Type.Array(Type.String())),
          vehicle: Type.Optional(VehicleProfileIdSchema),
          fail_fast: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          turn_costs: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/matrix',
    describeRoute({
      description:
        '\nThe [GET endpoint](#operation/getMatrix) has an URL length limitation, which hurts for many locations per request.\nIn those cases use this POST endpoint with a JSON as input. The only parameter in the URL will be the key.\nBoth request scenarios are identical except that all singular parameter names are named as their plural for a POST request.\nThe effected parameters are: `points`, `from_points`, `to_points`, and `out_arrays`. For the remaining parameters\nplease refer to the [guide of the GET endpoint](#operation/getMatrix).\n\n**Please note that in contrast to GET endpoint the points have to be specified as `[longitude, latitude]` array (in that order, similar to [GeoJson](http://geojson.org/geojson-spec.html#examples))**.\n\nFor example the query `point=10,11&point=20,22&vehicle=car` will be converted to the following JSON:\n```json\n{ "points": [[11,10], [22,20]], "vehicle": "car" }\n```\n\nA complete curl Example:\n```bash\ncurl -X POST -H "Content-Type: application/json" "https://graphhopper.com/api/1/matrix?key=[YOUR_KEY]" -d \'{"elevation":false,"out_arrays":["weights", "times"],"from_points":[[-0.087891,51.534377],[-0.090637,51.467697],[-0.171833,51.521241],[-0.211487,51.473685]],"to_points":[[-0.087891,51.534377],[-0.090637,51.467697],[-0.171833,51.521241],[-0.211487,51.473685]],"vehicle":"car"}\'\n```\n',
      operationId: 'postMatrix',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MatrixResponseSchema)) },
          },
          description: 'Matrix API response',
          headers: {
            'X-RateLimit-Credits': {
              description:
                'The credit costs for this request. Note it could be a decimal and even negative number, e.g. when an async request failed.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Your current daily credit limit.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'Your remaining credits until the reset.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description:
                'The number of seconds that you have to wait before a reset of the credit count is done.',
              schema: { type: 'integer' },
            },
          },
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GHErrorSchema)) } },
          description: 'Unexpected Error',
        },
      },
      summary: 'POST Matrix Endpoint',
      tags: ['Matrix API'],
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.Union([MatrixRequestSchema, SymmetricalMatrixRequestSchema])),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/matrix/calculate',
    describeRoute({
      description:
        'Prefer the [synchronous endpoint](#operation/postMatrix) and use this Batch endpoint for long running problems only.\n\nThe Batch Matrix endpoint allows using matrices with more locations and works asynchronously - similar to the [Batch Route Optimization endpoint](#operation/asyncVRP):\n * Create a HTTP POST request against `/matrix/calculate` and add the key in the URL: `/matrix/calculate?key=[YOUR_KEY]`. This will give you the `job_id` from the response json like `{ "job_id": "7ac65787-fb99-4e02-a832-2c3010c70097" }`\n * Poll via HTTP GET requests every 500ms against `/matrix/solution/[job_id]`\n\nHere are some full examples via curl:\n```bash\n$ curl -X POST -H "Content-Type: application/json" "https://graphhopper.com/api/1/matrix/calculate?key=[YOUR_KEY]" -d \'{"points":[[13.29895,52.48696],[13.370876,52.489575],[13.439026,52.511206]]}\'\n{"job_id":"7ac65787-fb99-4e02-a832-2c3010c70097"}\n```\n\nPick the returned `job_id` and use it in the next GET requests:\n```bash\n$ curl -X GET "https://graphhopper.com/api/1/matrix/solution/7ac65787-fb99-4e02-a832-2c3010c70097?key=[YOUR_KEY]"\n{"status":"waiting"}\n```\n\nWhen the calculation is finished (`status:finished`) the JSON response will contain the full matrix JSON under `solution`:\n```bash\n$ curl -X GET "https://graphhopper.com/api/1/matrix/solution/7ac65787-fb99-4e02-a832-2c3010c70097?key=[YOUR_KEY]"\n{"solution":{"weights":[[0.0,470.453,945.414],[503.793,0.0,580.871],[970.49,569.511,0.0]],"info":{"copyrights":["GraphHopper","OpenStreetMap contributors"]}},"status":"finished"}\n```\n\nPlease note that if an error occured while calculation the JSON will not have a status but contain directly the error message e.g.:\n```json\n{"message":"Cannot find from_points: 1"}\n```\nAnd the optional `hints` array.\n',
      operationId: 'calculateMatrix',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(JobIdSchema)) } },
          description: 'A jobId you can use to retrieve your solution from the server.',
          headers: {
            'X-RateLimit-Credits': {
              description:
                'The credit costs for this request. Note it could be a decimal and even negative number, e.g. when an async request failed.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Your current daily credit limit.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'Your remaining credits until the reset.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description:
                'The number of seconds that you have to wait before a reset of the credit count is done.',
              schema: { type: 'integer' },
            },
          },
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GHErrorSchema)) } },
          description: 'Unexpected Error',
        },
      },
      summary: 'Batch Matrix Endpoint',
      tags: ['Matrix API'],
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.Union([MatrixRequestSchema, SymmetricalMatrixRequestSchema])),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/matrix/solution/:jobId',
    describeRoute({
      description:
        'This endpoint returns the solution of a JSON submitted to the Batch Matrix endpoint. You can fetch it with the job_id, you have been sent.\n',
      operationId: 'getMatrixSolution',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MatrixResponseSchema)) },
          },
          description: 'A response containing the matrix',
          headers: {
            'X-RateLimit-Credits': {
              description:
                'The credit costs for this request. Note it could be a decimal and even negative number, e.g. when an async request failed.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Limit': {
              description: 'Your current daily credit limit.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'Your remaining credits until the reset.',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description:
                'The number of seconds that you have to wait before a reset of the credit count is done.',
              schema: { type: 'integer' },
            },
          },
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GHErrorSchema)) } },
          description: 'Unexpected Error',
        },
      },
      summary: 'GET Batch Matrix Endpoint',
      tags: ['Matrix API'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ jobId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )

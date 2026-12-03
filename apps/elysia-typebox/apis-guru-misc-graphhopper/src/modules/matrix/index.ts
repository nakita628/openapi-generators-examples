import { Elysia } from 'elysia'
import {
  GHErrorSchema,
  JobIdSchema,
  MatrixRequestSchema,
  MatrixResponseSchema,
  ResponseInfoSchema,
  SymmetricalMatrixRequestSchema,
  VehicleProfileIdSchema,
} from '../../components/schemas'
import { MatrixModel } from './model'

export const matrix = new Elysia()
  .model({
    GHError: GHErrorSchema,
    JobId: JobIdSchema,
    MatrixRequest: MatrixRequestSchema,
    MatrixResponse: MatrixResponseSchema,
    ResponseInfo: ResponseInfoSchema,
    SymmetricalMatrixRequest: SymmetricalMatrixRequestSchema,
    VehicleProfileId: VehicleProfileIdSchema,
  })
  .get('/matrix', ({ query }) => { throw new Error('Not implemented') }, {
    query: MatrixModel.getMatrixQuery,
    response: { 200: 'MatrixResponse', default: 'GHError' },
    detail: {
      tags: ['Matrix API'],
      summary: 'GET Matrix Endpoint',
      description:
        'With this Matrix Endpoint you submit the points and parameters via URL parameters and is the most convenient\nas it works out-of-the-box in the browser. If possible you should\nprefer using the [POST Matrix Endpoint](#operation/postMatrix) that avoids problems with many locations\nand can also gzip the **request**. (Note, that all endpoints return gzipped responses).\n',
      operationId: 'getMatrix',
    },
  })
  .post('/matrix', ({ body }) => { throw new Error('Not implemented') }, {
    body: MatrixModel.postMatrixBody,
    response: { 200: 'MatrixResponse', default: 'GHError' },
    detail: {
      tags: ['Matrix API'],
      summary: 'POST Matrix Endpoint',
      description:
        '\nThe [GET endpoint](#operation/getMatrix) has an URL length limitation, which hurts for many locations per request.\nIn those cases use this POST endpoint with a JSON as input. The only parameter in the URL will be the key.\nBoth request scenarios are identical except that all singular parameter names are named as their plural for a POST request.\nThe effected parameters are: `points`, `from_points`, `to_points`, and `out_arrays`. For the remaining parameters\nplease refer to the [guide of the GET endpoint](#operation/getMatrix).\n\n**Please note that in contrast to GET endpoint the points have to be specified as `[longitude, latitude]` array (in that order, similar to [GeoJson](http://geojson.org/geojson-spec.html#examples))**.\n\nFor example the query `point=10,11&point=20,22&vehicle=car` will be converted to the following JSON:\n```json\n{ "points": [[11,10], [22,20]], "vehicle": "car" }\n```\n\nA complete curl Example:\n```bash\ncurl -X POST -H "Content-Type: application/json" "https://graphhopper.com/api/1/matrix?key=[YOUR_KEY]" -d \'{"elevation":false,"out_arrays":["weights", "times"],"from_points":[[-0.087891,51.534377],[-0.090637,51.467697],[-0.171833,51.521241],[-0.211487,51.473685]],"to_points":[[-0.087891,51.534377],[-0.090637,51.467697],[-0.171833,51.521241],[-0.211487,51.473685]],"vehicle":"car"}\'\n```\n',
      operationId: 'postMatrix',
    },
  })
  .post('/matrix/calculate', ({ body }) => { throw new Error('Not implemented') }, {
    body: MatrixModel.calculateMatrixBody,
    response: { 200: 'JobId', default: 'GHError' },
    detail: {
      tags: ['Matrix API'],
      summary: 'Batch Matrix Endpoint',
      description:
        'Prefer the [synchronous endpoint](#operation/postMatrix) and use this Batch endpoint for long running problems only.\n\nThe Batch Matrix endpoint allows using matrices with more locations and works asynchronously - similar to the [Batch Route Optimization endpoint](#operation/asyncVRP):\n * Create a HTTP POST request against `/matrix/calculate` and add the key in the URL: `/matrix/calculate?key=[YOUR_KEY]`. This will give you the `job_id` from the response json like `{ "job_id": "7ac65787-fb99-4e02-a832-2c3010c70097" }`\n * Poll via HTTP GET requests every 500ms against `/matrix/solution/[job_id]`\n\nHere are some full examples via curl:\n```bash\n$ curl -X POST -H "Content-Type: application/json" "https://graphhopper.com/api/1/matrix/calculate?key=[YOUR_KEY]" -d \'{"points":[[13.29895,52.48696],[13.370876,52.489575],[13.439026,52.511206]]}\'\n{"job_id":"7ac65787-fb99-4e02-a832-2c3010c70097"}\n```\n\nPick the returned `job_id` and use it in the next GET requests:\n```bash\n$ curl -X GET "https://graphhopper.com/api/1/matrix/solution/7ac65787-fb99-4e02-a832-2c3010c70097?key=[YOUR_KEY]"\n{"status":"waiting"}\n```\n\nWhen the calculation is finished (`status:finished`) the JSON response will contain the full matrix JSON under `solution`:\n```bash\n$ curl -X GET "https://graphhopper.com/api/1/matrix/solution/7ac65787-fb99-4e02-a832-2c3010c70097?key=[YOUR_KEY]"\n{"solution":{"weights":[[0.0,470.453,945.414],[503.793,0.0,580.871],[970.49,569.511,0.0]],"info":{"copyrights":["GraphHopper","OpenStreetMap contributors"]}},"status":"finished"}\n```\n\nPlease note that if an error occured while calculation the JSON will not have a status but contain directly the error message e.g.:\n```json\n{"message":"Cannot find from_points: 1"}\n```\nAnd the optional `hints` array.\n',
      operationId: 'calculateMatrix',
    },
  })
  .get('/matrix/solution/:jobId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MatrixModel.getMatrixSolutionParams,
    response: { 200: 'MatrixResponse', default: 'GHError' },
    detail: {
      tags: ['Matrix API'],
      summary: 'GET Batch Matrix Endpoint',
      description:
        'This endpoint returns the solution of a JSON submitted to the Batch Matrix endpoint. You can fetch it with the job_id, you have been sent.\n',
      operationId: 'getMatrixSolution',
    },
  })

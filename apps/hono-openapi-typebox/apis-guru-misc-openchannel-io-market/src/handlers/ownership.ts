import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { OwnershipSchema, OwnershipPagesSchema } from '../components'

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

export const ownershipHandler = new Hono()
  .get(
    '/ownership',
    describeRoute({
      description:
        ' - Results are returned for the market provided within the basic authentication credentials ',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(OwnershipPagesSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Returns a paginated list of app licenses',
      tags: ['ownership : Find ownership'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query: Type.Optional(Type.String()),
          sort: Type.Optional(Type.String()),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ownership/install',
    describeRoute({
      description:
        ' - This method is called on behalf of a user - This method requires either a modelId from the app or a custom model - User data and statistics are recorded when this method is called ',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '402': {
          description: 'Payment Required - The App requires a user with pre-set payment details',
        },
        '404': { description: 'Not Found - The App is either restricted or was not found' },
        '409': {
          description:
            'Already Exists - The User already owns this app (or is already participating in a trial)',
        },
        '412': { description: "Payment Failed - The User's payment details are invalid" },
        default: {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(OwnershipSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Aquires an app license for a user (installs app)',
      tags: ['ownership : Find ownership'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          appId: Type.String(),
          userId: Type.String(),
          modelId: Type.Optional(Type.String()),
          model: Type.Optional(Type.String()),
          customData: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ownership/uninstall/:ownershipId',
    describeRoute({
      description:
        ' - This method is called on behalf of a user - User data and statistics are recorded when this method is called ',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - App is not found' },
        '409': { description: 'App is not owned by this user' },
        default: {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(OwnershipSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Uninstalls a license for a particular user and app (uninstalls app)',
      tags: ['ownership : Find ownership'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ownershipId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          userId: Type.String(),
          cancelOwnership: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          customData: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ownership/:ownershipId',
    describeRoute({
      description:
        ' - Results are returned for the market provided within the basic authentication credentials ',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(OwnershipSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Returns an ownership record',
      tags: ['ownership : Find ownership'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ownershipId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ownership/:ownershipId',
    describeRoute({
      description:
        ' - Results are returned for the market provided within the basic authentication credentials ',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(OwnershipSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Updates an ownership record',
      tags: ['ownership : Find ownership'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ownershipId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          customData: Type.Optional(Type.String()),
          expires: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ownership/:ownershipId',
    describeRoute({
      description:
        ' - Results are returned for the market provided within the basic authentication credentials ',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - The ownership was not found' },
        default: {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(OwnershipSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Updates ownership fields',
      tags: ['ownership : Find ownership'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ownershipId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          customData: Type.Optional(Type.String()),
          expires: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

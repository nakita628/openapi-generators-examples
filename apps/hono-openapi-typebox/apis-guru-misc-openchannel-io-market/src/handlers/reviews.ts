import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ReviewSchema, ReviewPagesSchema } from '../components'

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

export const reviewsHandler = new Hono()
  .get(
    '/reviews',
    describeRoute({
      description:
        '- Results are paginated and the default is value is 100 if no limit is provided\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ReviewPagesSchema)) } },
          description: 'OK',
        },
      },
      summary:
        'Find reviews for a particular App and marketplace. Results are automatically paginated when limit is set',
      tags: ['reviews : Find and modify reviews '],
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
    '/reviews',
    describeRoute({
      description:
        '- Only authenticated users are able to post reviews\n- Returns the newly created review\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '403': {
          description:
            'Forbidden - Users must have owned the app before they can post a review; Anonymous users cannot post reviews',
        },
        '409': { description: 'Already Exists - The User has already reviewed this app' },
        default: {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ReviewSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Post a review from a User and returns the new post',
      tags: ['reviews : Find and modify reviews '],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          appId: Type.String(),
          userId: Type.String(),
          userAccountId: Type.Optional(Type.String()),
          headline: Type.String(),
          rating: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          description: Type.String(),
          type: Type.Optional(Type.String()),
          mustOwnApp: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          autoApprove: Type.Optional(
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
    '/reviews/:reviewId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - Review is not found' },
        default: {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ReviewSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Find a Review within a particular App and marketplace',
      tags: ['reviews : Find and modify reviews '],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ reviewId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reviews/:reviewId',
    describeRoute({
      description:
        '- Only the review author is able to update their review\n- Returns the newly updated review\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '403': { description: 'Forbidden - Anonymous users cannot update reviews' },
        '404': { description: 'Not Found - This review was not found' },
        default: {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ReviewSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Update a review from a User and returns the new post',
      tags: ['reviews : Find and modify reviews '],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ reviewId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          userId: Type.String(),
          userAccountId: Type.String(),
          headline: Type.String(),
          rating: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          description: Type.String(),
          customData: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reviews/:reviewId',
    describeRoute({
      description: '- Only the review author is able to remove their review\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
      },
      summary: 'Remove a review',
      tags: ['reviews : Find and modify reviews '],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ reviewId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ userId: Type.String(), userAccountId: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/reviews/:reviewId',
    describeRoute({
      description:
        '- Only the review author is able to update their review\n- Returns the newly updated review\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '403': { description: 'Forbidden - Anonymous users cannot update reviews' },
        '404': { description: 'Not Found - This review was not found' },
        default: {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ReviewSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Update a review fields',
      tags: ['reviews : Find and modify reviews '],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ reviewId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          userId: Type.String(),
          userAccountId: Type.Optional(Type.String()),
          headline: Type.Optional(Type.String()),
          rating: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          description: Type.Optional(Type.String()),
          customData: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

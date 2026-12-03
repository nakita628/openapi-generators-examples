import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { HTTPValidationErrorSchema } from '../components'

export const recognizedLicensePlatesHandler = new Hono().get(
  '/recognized_license_plates',
  describeRoute({
    tags: ['App'],
    summary: 'Get Recognized License Plates',
    operationId: 'get_recognized_license_plates_recognized_license_plates_get',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'application/json': { schema: {} } },
      },
      '422': {
        description: 'Validation Error',
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
      },
    },
    security: [{ frigateUserAuth: [] }],
    description: '**Access:** Any authenticated user.',
  }),
  validator(
    'query',
    v.partial(
      v.object({
        split_joined: v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

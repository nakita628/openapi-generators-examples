import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      split_joined: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

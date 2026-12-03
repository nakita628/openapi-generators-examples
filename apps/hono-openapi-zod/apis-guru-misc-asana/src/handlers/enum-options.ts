import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EnumOptionSchema,
  EnumOptionRequestSchema,
  BadRequestResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  NotFoundResponse,
  UnauthorizedResponse,
} from '../components'

export const enumOptionsHandler = new Hono().put(
  '/enum_options/:enum_option_gid',
  describeRoute({
    description:
      'Updates an existing enum option. Enum custom fields require at least one enabled enum option.\nLocked custom fields can only be updated by the user who locked the field.\nReturns the full record of the updated enum option.',
    operationId: 'updateEnumOption',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(z.object({ data: EnumOptionSchema.exactOptional() })),
          },
        },
        description: 'Successfully updated the specified custom field enum.',
      },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '404': NotFoundResponse,
      '500': InternalServerErrorResponse,
    },
    summary: 'Update an enum option',
    tags: ['Custom fields'],
  }),
  validator('param', z.object({ enum_option_gid: z.string() })),
  validator(
    'query',
    z.object({
      opt_pretty: z.stringbool().exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  ),
  validator('json', z.object({ data: EnumOptionRequestSchema.exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)

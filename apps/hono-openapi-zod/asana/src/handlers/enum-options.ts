import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EnumOptionSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
} from '../components'

export const enumOptionsHandler = new Hono().put(
  '/enum_options/:enum_option_gid',
  describeRoute({
    summary: 'Update an enum option',
    description:
      '<b>Required scope: </b><code>custom_fields:write</code>\n\nUpdates an existing enum option. Enum custom fields require at least one enabled enum option.\nLocked custom fields can only be updated by the user who locked the field.\nReturns the full record of the updated enum option.',
    tags: ['Custom fields'],
    operationId: 'updateEnumOption',
    responses: {
      '200': {
        description: 'Successfully updated the specified custom field enum.',
        content: {
          'application/json': {
            schema: resolver(z.object({ data: EnumOptionSchema.exactOptional() })),
          },
        },
      },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '404': NotFoundResponse,
      '500': InternalServerErrorResponse,
    },
    security: [{ personalAccessToken: [] }, { oauth2: ['custom_fields:write'] }],
  }),
  validator('param', z.object({ enum_option_gid: z.string() })),
  validator(
    'query',
    z.object({
      opt_pretty: z.stringbool().exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['color', 'enabled', 'name'])),
        )
        .exactOptional(),
    }),
  ),
  validator('json', z.object({ data: EnumOptionSchema.exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)

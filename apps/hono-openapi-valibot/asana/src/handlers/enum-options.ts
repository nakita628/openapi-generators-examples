import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          'application/json': { schema: resolver(v.partial(v.object({ data: EnumOptionSchema }))) },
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
  validator('param', v.object({ enum_option_gid: v.string() })),
  validator(
    'query',
    v.partial(
      v.object({
        opt_pretty: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        opt_fields: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['color', 'enabled', 'name'])),
        ),
      }),
    ),
  ),
  validator('json', v.partial(v.object({ data: EnumOptionSchema }))),
  (c) => { throw new Error('Not implemented') },
)

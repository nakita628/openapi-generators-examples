import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          'application/json': { schema: resolver(v.partial(v.object({ data: EnumOptionSchema }))) },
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
          v.array(v.string()),
        ),
      }),
    ),
  ),
  validator('json', v.partial(v.object({ data: EnumOptionRequestSchema }))),
  (c) => { throw new Error('Not implemented') },
)

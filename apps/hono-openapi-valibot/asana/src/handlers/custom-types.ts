import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CustomTypeResponseSchema,
  NextPageSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
} from '../components'

export const customTypesHandler = new Hono()
  .get(
    '/custom_types',
    describeRoute({
      summary: 'Get all custom types associated with an object',
      description:
        '<b>Required scope: </b><code>custom_types:read</code>\n\nReturns a list of all of the custom types associated with an object. Exactly one of `project` or `workspace` must be provided as a query parameter. When `workspace` is provided, all custom types in the workspace are listed, including types created by Asana products. Note that, as in all queries to collections which return compact representation, `opt_fields` can be used to include more data than is returned in the compact representation. See the [documentation for input/output options](https://developers.asana.com/docs/inputoutput-options) for more information.',
      tags: ['Custom types'],
      operationId: 'getCustomTypes',
      responses: {
        '200': {
          description: 'Successfully retrieved custom types',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({ data: v.array(CustomTypeResponseSchema), next_page: NextPageSchema }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['custom_types:read'] }],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          project: v.string(),
          workspace: v.string(),
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          offset: v.string(),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'asana_created_type_identifier',
                'name',
                'offset',
                'path',
                'status_options',
                'status_options.color',
                'status_options.completion_state',
                'status_options.enabled',
                'status_options.name',
                'uri',
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/custom_types/:custom_type_gid',
    describeRoute({
      summary: 'Get a custom type',
      description:
        '<b>Required scope: </b><code>custom_types:read</code>\n\nReturns the complete custom type record for a single custom type.',
      tags: ['Custom types'],
      operationId: 'getCustomType',
      responses: {
        '200': {
          description: 'Successfully retrieved the requested custom type.',
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ data: CustomTypeResponseSchema }))),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['custom_types:read'] }],
    }),
    validator('param', v.object({ custom_type_gid: v.string() })),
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
            v.array(
              v.picklist([
                'asana_created_type_identifier',
                'name',
                'status_options',
                'status_options.color',
                'status_options.completion_state',
                'status_options.enabled',
                'status_options.name',
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  WarninglistIdSchema,
  WarninglistListResponseResponse,
  WarninglistToggleEnabledResponseResponse,
  WarninglistResponseResponse,
  WarninglistMatchListResponseResponse,
  UpdateWarninglistsResponseResponse,
  ApiErrorResponseResponse,
  NotFoundApiErrorResponseResponse,
  UnauthorizedApiErrorResponseResponse,
} from '../components'

export const warninglistsHandler = new Hono()
  .get(
    '/warninglists',
    describeRoute({
      summary: 'Get a list of warninglists',
      operationId: 'getWarninglists',
      tags: ['Warninglists'],
      responses: {
        '200': WarninglistListResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/warninglists',
    describeRoute({
      summary: 'Search warninglists',
      operationId: 'searchWarninglists',
      tags: ['Warninglists'],
      responses: {
        '200': WarninglistListResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'form',
      v.partial(
        v.object({
          value: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Search term to be used to match warninglists name, description or type.',
            ),
          ),
          enabled: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/warninglists/toggleEnable',
    describeRoute({
      summary: 'Enable/disable warninglists',
      operationId: 'toggleEnableWarninglist',
      tags: ['Warninglists'],
      responses: {
        '200': WarninglistToggleEnabledResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'form',
      v.partial(
        v.object({
          id: v.union([
            WarninglistIdSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(WarninglistIdSchema),
            ),
          ]),
          name: v.union([
            v.pipe(v.string(), v.metadata({ examples: ['%search term%'] })),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: ['%search term%'] }))),
            ),
          ]),
          enabled: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/warninglists/view/:warninglistId',
    describeRoute({
      summary: 'Get warninglist by ID',
      operationId: 'getWarninglistById',
      tags: ['Warninglists'],
      responses: {
        '200': WarninglistResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', v.object({ warninglistId: WarninglistIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/warninglists/checkValue',
    describeRoute({
      summary: 'Check if a list of values matches any warninglists',
      operationId: 'checkValueWarninglistsMatches',
      tags: ['Warninglists'],
      responses: {
        '200': WarninglistMatchListResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('json', v.array(v.pipe(v.string(), v.metadata({ examples: ['10.128.0.2'] })))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/warninglists/update',
    describeRoute({
      summary: 'Update warninglists',
      operationId: 'updateWarninglists',
      tags: ['Warninglists'],
      responses: {
        '200': UpdateWarninglistsResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )

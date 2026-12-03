import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'value?': type('string | null').describe(
          'Search term to be used to match warninglists name, description or type.',
        ),
        'enabled?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).or('null'),
        ),
      }),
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
      type({
        'id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            WarninglistIdSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(WarninglistIdSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'name?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
    validator('param', type({ warninglistId: WarninglistIdSchema })),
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
    validator('json', type('string[]')),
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

import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        value: z
          .string()
          .nullable()
          .meta({
            description: 'Search term to be used to match warninglists name, description or type.',
          })
          .exactOptional(),
        enabled: z
          .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable())
          .exactOptional(),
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
      z.object({
        id: z
          .union([
            WarninglistIdSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(WarninglistIdSchema),
            ),
          ])
          .exactOptional(),
        name: z
          .union([
            z.string().meta({ examples: ['%search term%'] }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ examples: ['%search term%'] })),
            ),
          ])
          .exactOptional(),
        enabled: z.stringbool().exactOptional(),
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
    validator('param', z.object({ warninglistId: WarninglistIdSchema })),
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
    validator('json', z.array(z.string().meta({ examples: ['10.128.0.2'] }))),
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

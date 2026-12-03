import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const serviceLogsHandler = new Hono()
  .get(
    '/service_logs/list_files',
    describeRoute({
      summary: 'list log files ordered by timestamp',
      operationId: 'listLogFiles',
      tags: ['service_logs'],
      responses: {
        '200': {
          description: 'time',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    hostname: z.string(),
                    mode: z.string(),
                    worker_group: z.string().exactOptional(),
                    log_ts: z.iso.datetime({ offset: true }),
                    file_path: z.string(),
                    ok_lines: z.int().exactOptional(),
                    err_lines: z.int().exactOptional(),
                    json_fmt: z.boolean(),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        before: z.iso.datetime({ offset: true }).exactOptional(),
        after: z.iso.datetime({ offset: true }).exactOptional(),
        with_error: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/service_logs/get_log_file/:path',
    describeRoute({
      summary: 'get log file by path',
      operationId: 'getLogFile',
      tags: ['service_logs'],
      responses: {
        '200': {
          description: 'log stream',
          content: { 'text/plain': { schema: resolver(z.string()) } },
        },
      },
    }),
    validator('param', z.object({ path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )

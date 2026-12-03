import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ConcurrencyGroupSchema } from '../components'

export const concurrencyGroupsHandler = new Hono()
  .get(
    '/concurrency_groups/list',
    describeRoute({
      summary: 'List all concurrency groups',
      operationId: 'listConcurrencyGroups',
      tags: ['concurrencyGroups'],
      responses: {
        '200': {
          description: 'all concurrency groups',
          content: { 'application/json': { schema: resolver(v.array(ConcurrencyGroupSchema)) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/concurrency_groups/prune/:concurrency_id',
    describeRoute({
      summary: 'Delete concurrency group',
      operationId: 'deleteConcurrencyGroup',
      tags: ['concurrencyGroups'],
      responses: {
        '200': {
          description: 'concurrency group removed',
          content: { 'application/json': { schema: resolver(v.partial(v.object({}))) } },
        },
      },
    }),
    validator('param', v.object({ concurrency_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/concurrency_groups/:id/key',
    describeRoute({
      summary: 'Get the concurrency key for a job that has concurrency limits enabled',
      description:
        "Requires read access to the job, the same as reading the run itself. Returns 403 for a workspace member who cannot see the run, and 404 when the caller is not a member of the job's workspace.",
      operationId: 'getConcurrencyKey',
      tags: ['concurrencyGroups'],
      responses: {
        '200': {
          description: 'concurrency key for given job',
          content: { 'application/json': { schema: resolver(v.string()) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/concurrency_groups/:id/key_status',
    describeRoute({
      summary: "Get a job's concurrency key and whether its limit held it back",
      description:
        'Requires read access to the job, the same as reading the run itself. Returns null when the job has no concurrency key.',
      operationId: 'getConcurrencyKeyStatus',
      tags: ['concurrencyGroups'],
      responses: {
        '200': {
          description: 'concurrency key and deferral of the given job',
          content: {
            'application/json': {
              schema: resolver(
                v.nullable(
                  v.object({
                    key: v.string(),
                    deferred_from: v.optional(
                      v.pipe(
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                        v.description(
                          'When the job was first due. Set the first time its concurrency limit held it back, and kept after it ran.',
                        ),
                      ),
                    ),
                    released_at: v.optional(
                      v.pipe(
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                        v.description(
                          'When the concurrency limit let in a job it had held back, as the time the job was last due. The rest until it started is queue time.',
                        ),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(z.array(ConcurrencyGroupSchema)) } },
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
          content: { 'application/json': { schema: resolver(z.object({})) } },
        },
      },
    }),
    validator('param', z.object({ concurrency_id: z.string() })),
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
          content: { 'application/json': { schema: resolver(z.string()) } },
        },
      },
    }),
    validator('param', z.object({ id: z.uuid() })),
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
                z
                  .object({
                    key: z.string(),
                    deferred_from: z.iso
                      .datetime({ offset: true })
                      .nullable()
                      .meta({
                        description:
                          'When the job was first due. Set the first time its concurrency limit held it back, and kept after it ran.',
                      })
                      .exactOptional(),
                    released_at: z.iso
                      .datetime({ offset: true })
                      .nullable()
                      .meta({
                        description:
                          'When the concurrency limit let in a job it had held back, as the time the job was last due. The rest until it started is queue time.',
                      })
                      .exactOptional(),
                  })
                  .nullable(),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )

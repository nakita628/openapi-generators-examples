import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DiskWithCursorSchema,
  DiskSnapshotSchema,
  SnapshotRestorePOSTSchema,
  _400BadRequestResponse,
  _401UnauthorizedResponse,
  _403ForbiddenResponse,
  _404NotFoundResponse,
  _406NotAcceptableResponse,
  _410GoneResponse,
  _429RateLimitResponse,
  _500InternalServerErrorResponse,
  _503ServiceUnavailableResponse,
} from '../components'

export const disksHandler = new Hono()
  .get(
    '/disks',
    describeRoute({
      summary: 'List disks',
      description:
        'List persistent disks matching the provided filters. If no filters are provided, returns all disks you have permissions to view.\n',
      operationId: 'list-disks',
      tags: ['Disks'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(z.array(DiskWithCursorSchema)) } },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'query',
      z.object({
        ownerId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        diskId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(Paths1disks1DiskIdParameters0Schema),
          )
          .exactOptional(),
        name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        serviceId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/disks',
    describeRoute({
      summary: 'Add disk',
      description:
        'Attach a persistent disk to a web service, private service, or background worker.\n\nThe service must be redeployed for the disk to be attached.\n',
      operationId: 'add-disk',
      tags: ['Disks'],
      responses: {
        '201': {
          description: 'Created',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  id: Paths1disks1DiskIdParameters0Schema,
                  name: z.string(),
                  sizeGB: z.int(),
                  mountPath: z.string(),
                  serviceId: z.string().exactOptional(),
                  createdAt: z.iso.datetime({ offset: true }),
                  updatedAt: z.iso.datetime({ offset: true }),
                }),
              ),
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'json',
      z.object({ name: z.string(), sizeGB: z.int(), mountPath: z.string(), serviceId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/disks/:diskId',
    describeRoute({
      summary: 'Retrieve disk',
      description: 'Retrieve the persistent disk with the provided ID.\n',
      operationId: 'retrieve-disk',
      tags: ['Disks'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1disks/post/responses/201/content/application~1json/schema',
              },
            },
          },
        },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'param',
      z.object({
        diskId: z
          .string()
          .regex(/^dsk-[0-9a-z]{20}$/)
          .meta({ examples: ['dsk-cph1rs3idesc73a2b2mg'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/disks/:diskId',
    describeRoute({
      summary: 'Delete disk',
      description:
        "Delete a persistent disk attached to a service.\n\n**All data on the disk will be lost.** The disk's associated service will immediately lose access to it.\n",
      operationId: 'delete-disk',
      tags: ['Disks'],
      responses: {
        '204': { description: 'Disk deleted' },
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'param',
      z.object({
        diskId: z
          .string()
          .regex(/^dsk-[0-9a-z]{20}$/)
          .meta({ examples: ['dsk-cph1rs3idesc73a2b2mg'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/disks/:diskId',
    describeRoute({
      summary: 'Update disk',
      description:
        "Update the persistent disk with the provided ID.\n\nThe disk's associated service must be deployed and active for updates to take effect.\n\nWhen resizing a disk, the new size must be greater than the current size.\n",
      operationId: 'update-disk',
      tags: ['Disks'],
      responses: {
        '200': {
          description: 'Updated',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1disks/post/responses/201/content/application~1json/schema',
              },
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'param',
      z.object({
        diskId: z
          .string()
          .regex(/^dsk-[0-9a-z]{20}$/)
          .meta({ examples: ['dsk-cph1rs3idesc73a2b2mg'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        name: z.string().exactOptional(),
        sizeGB: z.int().exactOptional(),
        mountPath: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/disks/:diskId/snapshots',
    describeRoute({
      summary: 'List snapshots',
      description:
        "List snapshots for the persistent disk with the provided ID. Each snapshot is a point-in-time copy of the disk's data.\n",
      operationId: 'list-snapshots',
      tags: ['Disks'],
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(z.array(DiskSnapshotSchema)) } },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ diskId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/disks/:diskId/snapshots/restore',
    describeRoute({
      summary: 'Restore snapshot',
      description:
        'Restore a persistent disk to an available snapshot.\n\n**This operation is irreversible.** It will overwrite the current disk data. It might also trigger a service deploy.\n\nSnapshot keys returned from the [List snapshots](https://api-docs.render.com/reference/list-snapshots) endpoint expire after 24 hours. If a snapshot key has expired, query the endpoint again for a new key.\n',
      operationId: 'restore-snapshot',
      tags: ['Disks'],
      responses: {
        '200': {
          description: 'Restored',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1disks/post/responses/201/content/application~1json/schema',
              },
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '403': _403ForbiddenResponse,
        '404': _404NotFoundResponse,
        '406': _406NotAcceptableResponse,
        '410': _410GoneResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', z.object({ diskId: z.string() })),
    validator('json', SnapshotRestorePOSTSchema),
    (c) => { throw new Error('Not implemented') },
  )

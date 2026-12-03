import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ArchiveSchema, ArchivesSchema, ClientErrorSchema } from '../components'

export const archivesHandler = new Hono()
  .get(
    '/archives',
    describeRoute({
      operationId: 'get_archives_v2025.0',
      summary: 'List archives',
      description:
        'Retrieves archives for an enterprise.\n\nTo learn more about the archive APIs, see the [Archive API Guide](https://developer.box.com/guides/archives).',
      responses: {
        '200': {
          description: 'Returns a list of archives in the enterprise.',
          content: { 'application/json': { schema: resolver(ArchivesSchema) } },
        },
        '400': {
          description: 'Returned when some of the parameters are missing or not valid.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '403': {
          description:
            'Returned when the authenticated user does not have the right\npermissions to list archives.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '500': {
          description: 'Returned when an unexpected server error occurs.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'Returned when an unexpected client error occurs.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Archives'],
    }),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'marker?': 'string',
      }),
    ),
    validator('header', type({ 'box-version': "'2025.0'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/archives',
    describeRoute({
      operationId: 'post_archives_v2025.0',
      summary: 'Create archive',
      description:
        'Creates an archive.\n\nTo learn more about the archive APIs, see the [Archive API Guide](https://developer.box.com/guides/archives).',
      responses: {
        '201': {
          description: 'Returns a new archive object.',
          content: { 'application/json': { schema: resolver(ArchiveSchema) } },
        },
        '400': {
          description: 'Returned when some of the parameters are missing or not valid.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '403': {
          description:
            'Returned when the authenticated user does not have the right\npermissions to create an archive.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '409': {
          description: 'Returned when an archive with the given name already exists.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '500': {
          description: 'Returned when an unexpected server error occurs.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'Returned when an unexpected client error occurs.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Archives'],
    }),
    validator('header', type({ 'box-version': "'2025.0'" })),
    validator(
      'json',
      type({
        name: type('string').describe('The name of the archive.'),
        'description?': type('string').describe('The description of the archive.'),
        'storage_policy_id?': type('string').describe(
          'The ID of the storage policy that the archive is assigned to.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/archives/:archive_id',
    describeRoute({
      operationId: 'put_archives_id_v2025.0',
      summary: 'Update archive',
      description:
        'Updates an archive.\n\nTo learn more about the archive APIs, see the [Archive API Guide](https://developer.box.com/guides/archives).',
      responses: {
        '200': {
          description: 'Returns the updated archive object.',
          content: { 'application/json': { schema: resolver(ArchiveSchema) } },
        },
        '400': {
          description: 'Returned when some of the parameters are not valid.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '403': {
          description:
            'Returned when the authenticated user does not have the right\npermissions to update the archive.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '404': {
          description: 'Returned when the archive is not found.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '409': {
          description: 'Returned when an archive with the given name already exists.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '500': {
          description: 'Returned when an unexpected server error occurs.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'Returned when an unexpected client error occurs.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Archives'],
    }),
    validator('param', type({ archive_id: 'string' })),
    validator('header', type({ 'box-version': "'2025.0'" })),
    validator(
      'json',
      type({
        'name?': type('string').describe('The name of the archive.'),
        'description?': type('string').describe('The description of the archive.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/archives/:archive_id',
    describeRoute({
      operationId: 'delete_archives_id_v2025.0',
      summary: 'Delete archive',
      description:
        'Permanently deletes an archive.\n\nTo learn more about the archive APIs, see the [Archive API Guide](https://developer.box.com/guides/archives).\n\n<Danger>\nThis endpoint is currently unavailable. Please contact support for assistance.\n</Danger>',
      responses: {
        '204': { description: 'Returns an empty response when the archive has been deleted.' },
        '400': {
          description: 'Returns an error if the archive is not empty.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '401': {
          description:
            'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '403': {
          description:
            'Returns an error if the user does not have the right\npermissions to delete the archive.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '404': {
          description: 'Returns an error if the archive is not found.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '500': {
          description: 'An unexpected server error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Archives'],
    }),
    validator('param', type({ archive_id: 'string' })),
    validator('header', type({ 'box-version': "'2025.0'" })),
    (c) => { throw new Error('Not implemented') },
  )

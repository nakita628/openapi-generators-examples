import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  EntityNotFoundExceptionSchema,
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  OperationTimeoutExceptionSchema,
  AccessDeniedExceptionSchema,
  ConcurrentModificationExceptionSchema,
  LFTagValueSchema,
  UpdateLFTagResponseSchema,
} from '../components'

export const updateLfTagHandler = new Hono().post(
  '/UpdateLFTag',
  describeRoute({
    operationId: 'UpdateLFTag',
    description:
      'Updates the list of possible values for the specified LF-tag key. If the LF-tag does not exist, the operation throws an EntityNotFoundException. The values in the delete key values will be deleted from list of possible values. If any value in the delete key values is attached to a resource, then API errors out with a 400 Exception - "Update not allowed". Untag the attribute before deleting the LF-tag key\'s value. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateLFTagResponseSchema) } },
      },
      '480': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '482': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '483': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
      },
      '484': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
      },
      '485': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      CatalogId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
          ),
        ),
      ),
      TagKey: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@%]*)$/u),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        v.description('The key-name for the LF-tag for which to add or delete values.'),
      ),
      TagValuesToDelete: v.optional(
        v.pipe(
          v.pipe(v.array(LFTagValueSchema), v.minLength(1), v.maxLength(50)),
          v.description('A list of LF-tag values to delete from the LF-tag.'),
        ),
      ),
      TagValuesToAdd: v.optional(
        v.pipe(
          v.pipe(v.array(LFTagValueSchema), v.minLength(1), v.maxLength(50)),
          v.description('A list of LF-tag values to add from the LF-tag.'),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

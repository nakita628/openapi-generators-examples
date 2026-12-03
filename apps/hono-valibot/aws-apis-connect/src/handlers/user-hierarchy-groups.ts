import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TagValueSchema } from '../components'

export const userHierarchyGroupsHandler = new Hono()
  .put(
    '/user-hierarchy-groups/:InstanceId',
    sValidator(
      'param',
      v.object({ InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)) }),
    ),
    sValidator(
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
    sValidator(
      'json',
      v.object({
        Name: v.pipe(
          v.string(),
          v.description(
            'The name of the user hierarchy group. Must not be more than 100 characters.',
          ),
        ),
        ParentGroupId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The identifier for the parent hierarchy group. The user hierarchy is created at level one if the parent group ID is null.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user-hierarchy-groups/:InstanceId/:HierarchyGroupId',
    sValidator(
      'param',
      v.object({
        HierarchyGroupId: v.string(),
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      }),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user-hierarchy-groups/:InstanceId/:HierarchyGroupId',
    sValidator(
      'param',
      v.object({
        HierarchyGroupId: v.string(),
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      }),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user-hierarchy-groups/:InstanceId/:HierarchyGroupId/name',
    sValidator(
      'param',
      v.object({
        HierarchyGroupId: v.string(),
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      }),
    ),
    sValidator(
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
    sValidator(
      'json',
      v.object({
        Name: v.pipe(
          v.string(),
          v.description('The name of the hierarchy group. Must not be more than 100 characters.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

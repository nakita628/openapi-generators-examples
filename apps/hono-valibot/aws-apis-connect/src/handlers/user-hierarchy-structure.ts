import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { HierarchyLevelUpdateSchema } from '../components'

export const userHierarchyStructureHandler = new Hono()
  .get(
    '/user-hierarchy-structure/:InstanceId',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user-hierarchy-structure/:InstanceId',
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
        HierarchyStructure: v.pipe(
          v.partial(
            v.object({
              LevelOne: v.intersect([
                HierarchyLevelUpdateSchema,
                v.pipe(v.any(), v.description('The update for level one.')),
              ]),
              LevelTwo: v.intersect([
                HierarchyLevelUpdateSchema,
                v.pipe(v.any(), v.description('The update for level two.')),
              ]),
              LevelThree: v.intersect([
                HierarchyLevelUpdateSchema,
                v.pipe(v.any(), v.description('The update for level three.')),
              ]),
              LevelFour: v.intersect([
                HierarchyLevelUpdateSchema,
                v.pipe(v.any(), v.description('The update for level four.')),
              ]),
              LevelFive: v.intersect([
                HierarchyLevelUpdateSchema,
                v.pipe(v.any(), v.description('The update for level five.')),
              ]),
            }),
          ),
          v.description('Contains information about the level hierarchy to update.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

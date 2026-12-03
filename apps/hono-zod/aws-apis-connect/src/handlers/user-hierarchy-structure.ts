import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { HierarchyLevelUpdateSchema } from '../components'

export const userHierarchyStructureHandler = new Hono()
  .get(
    '/user-hierarchy-structure/:InstanceId',
    sValidator('param', z.object({ InstanceId: z.string().min(1).max(100) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user-hierarchy-structure/:InstanceId',
    sValidator('param', z.object({ InstanceId: z.string().min(1).max(100) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        HierarchyStructure: z
          .object({
            LevelOne: z
              .intersection(
                HierarchyLevelUpdateSchema,
                z.any().meta({ description: 'The update for level one.' }),
              )
              .exactOptional(),
            LevelTwo: z
              .intersection(
                HierarchyLevelUpdateSchema,
                z.any().meta({ description: 'The update for level two.' }),
              )
              .exactOptional(),
            LevelThree: z
              .intersection(
                HierarchyLevelUpdateSchema,
                z.any().meta({ description: 'The update for level three.' }),
              )
              .exactOptional(),
            LevelFour: z
              .intersection(
                HierarchyLevelUpdateSchema,
                z.any().meta({ description: 'The update for level four.' }),
              )
              .exactOptional(),
            LevelFive: z
              .intersection(
                HierarchyLevelUpdateSchema,
                z.any().meta({ description: 'The update for level five.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains information about the level hierarchy to update.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

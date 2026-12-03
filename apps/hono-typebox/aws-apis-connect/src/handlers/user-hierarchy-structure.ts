import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { HierarchyLevelUpdateSchema } from '../components'

export const userHierarchyStructureHandler = new Hono()
  .get(
    '/user-hierarchy-structure/:InstanceId',
    tbValidator(
      'param',
      Type.Object({ InstanceId: Type.String({ minLength: 1, maxLength: 100 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user-hierarchy-structure/:InstanceId',
    tbValidator(
      'param',
      Type.Object({ InstanceId: Type.String({ minLength: 1, maxLength: 100 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        HierarchyStructure: Type.Object(
          {
            LevelOne: Type.Optional(
              Type.Intersect([
                HierarchyLevelUpdateSchema,
                Type.Any({ description: 'The update for level one.' }),
              ]),
            ),
            LevelTwo: Type.Optional(
              Type.Intersect([
                HierarchyLevelUpdateSchema,
                Type.Any({ description: 'The update for level two.' }),
              ]),
            ),
            LevelThree: Type.Optional(
              Type.Intersect([
                HierarchyLevelUpdateSchema,
                Type.Any({ description: 'The update for level three.' }),
              ]),
            ),
            LevelFour: Type.Optional(
              Type.Intersect([
                HierarchyLevelUpdateSchema,
                Type.Any({ description: 'The update for level four.' }),
              ]),
            ),
            LevelFive: Type.Optional(
              Type.Intersect([
                HierarchyLevelUpdateSchema,
                Type.Any({ description: 'The update for level five.' }),
              ]),
            ),
          },
          { description: 'Contains information about the level hierarchy to update.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

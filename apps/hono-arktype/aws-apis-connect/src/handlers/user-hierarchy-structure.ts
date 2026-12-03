import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { HierarchyLevelUpdateSchema } from '../components'

export const userHierarchyStructureHandler = new Hono()
  .get(
    '/user-hierarchy-structure/:InstanceId',
    sValidator(
      'param',
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user-hierarchy-structure/:InstanceId',
    sValidator(
      'param',
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        HierarchyStructure: type({
          'LevelOne?': type(HierarchyLevelUpdateSchema).and(
            type('unknown').describe('The update for level one.'),
          ),
          'LevelTwo?': type(HierarchyLevelUpdateSchema).and(
            type('unknown').describe('The update for level two.'),
          ),
          'LevelThree?': type(HierarchyLevelUpdateSchema).and(
            type('unknown').describe('The update for level three.'),
          ),
          'LevelFour?': type(HierarchyLevelUpdateSchema).and(
            type('unknown').describe('The update for level four.'),
          ),
          'LevelFive?': type(HierarchyLevelUpdateSchema).and(
            type('unknown').describe('The update for level five.'),
          ),
        }).describe('Contains information about the level hierarchy to update.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeUserHierarchyStructureResponseSchema,
  HierarchyLevelUpdateSchema,
} from '../components'

const t = initTRPC.create()

export const userHierarchyStructureRouter = t.router({
  getUserHierarchyStructureInstanceId: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    )
    .output(DescribeUserHierarchyStructureResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserHierarchyStructureInstanceId: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

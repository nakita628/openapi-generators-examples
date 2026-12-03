import { Elysia, t } from 'elysia'
import {
  PortSchema,
  TargetDescriptionSchema,
  TargetIdSchema,
  ZoneNameSchema,
} from '../../components/schemas'
import { ActionDescribetargethealthModel } from './model'

export const actionDescribetargethealth = new Elysia()
  .model({
    Port: PortSchema,
    TargetDescription: TargetDescriptionSchema,
    TargetId: TargetIdSchema,
    ZoneName: ZoneNameSchema,
  })
  .get('/#Action=DescribeTargetHealth', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribetargethealthModel.GET_DescribeTargetHealthQuery,
    headers: ActionDescribetargethealthModel.GET_DescribeTargetHealthHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the health of the specified targets or all of your targets.',
      operationId: 'GET_DescribeTargetHealth',
    },
  })
  .post('/#Action=DescribeTargetHealth', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribetargethealthModel.POST_DescribeTargetHealthQuery,
    headers: ActionDescribetargethealthModel.POST_DescribeTargetHealthHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the health of the specified targets or all of your targets.',
      operationId: 'POST_DescribeTargetHealth',
    },
  })

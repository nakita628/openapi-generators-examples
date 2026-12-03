import { Elysia } from 'elysia'
import {
  AddressSchema,
  ContactSchema,
  EmailSchema,
  ExceptionSchema,
  JudgeSchema,
  JudgeTypeSchema,
  PhoneSchema,
  PossibleNormJudgeSchema,
} from '../../components/schemas'
import { JudgeModel } from './model'

export const judge = new Elysia()
  .model({
    Address: AddressSchema,
    Contact: ContactSchema,
    Email: EmailSchema,
    Exception: ExceptionSchema,
    Judge: JudgeSchema,
    JudgeType: JudgeTypeSchema,
    Phone: PhoneSchema,
    PossibleNormJudge: PossibleNormJudgeSchema,
  })
  .get('/judge/:judgeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: JudgeModel.getJudgeByIdParams,
    response: { 200: 'Judge', 404: 'Exception', 451: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Case Docket API'],
      summary: 'Gets details for a requested Judge ID.',
      description: 'Retrieve the judge with the specified judgeId value.',
      operationId: 'getJudgeById',
      security: [{ bearerAuth: [] }],
    },
  })

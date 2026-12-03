import { t, type UnwrapSchema } from 'elysia'
import {
  RequestResponsePairSchema,
  TestResultSchema,
  UnidirectionalEventSchema,
} from '../../components/schemas'

export const TestsModel = {
  GetTestResultsByServiceParams: t.Object({ serviceId: t.String() }),
  GetTestResultsByServiceResponse200: t.Array(TestResultSchema),
  GetTestResultsByServiceCounterParams: t.Object({ serviceId: t.String() }),
  GetTestResultParams: t.Object({ id: t.String() }),
  GetEventsByTestCaseParams: t.Object({ id: t.String(), testCaseId: t.String() }),
  GetEventsByTestCaseResponse200: t.Array(UnidirectionalEventSchema),
  GetMessagesByTestCaseParams: t.Object({ id: t.String(), testCaseId: t.String() }),
  GetMessagesByTestCaseResponse200: t.Array(RequestResponsePairSchema),
  ReportTestCaseResultParams: t.Object({ id: t.String() }),
} as const

export type TestsModel = { [k in keyof typeof TestsModel]: UnwrapSchema<(typeof TestsModel)[k]> }

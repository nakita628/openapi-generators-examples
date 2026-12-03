import { Elysia } from 'elysia'
import {
  CountryParametersSchema,
  CustomerIdSchema,
  EntityIdSchema,
  GetQualificationScoreRequestSchema,
  GetQualificationScoreResponseSchema,
  IntegerSchema,
  LocaleSchema,
  QualificationSchema,
  QualificationStatusSchema,
  RequestErrorSchema,
  ServiceFaultSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetMturkrequesterservicev20170117GetqualificationscoreModel } from './model'

export const xAmzTargetMturkrequesterservicev20170117Getqualificationscore = new Elysia()
  .model({
    CountryParameters: CountryParametersSchema,
    CustomerId: CustomerIdSchema,
    EntityId: EntityIdSchema,
    GetQualificationScoreRequest: GetQualificationScoreRequestSchema,
    GetQualificationScoreResponse: GetQualificationScoreResponseSchema,
    Integer: IntegerSchema,
    Locale: LocaleSchema,
    Qualification: QualificationSchema,
    QualificationStatus: QualificationStatusSchema,
    RequestError: RequestErrorSchema,
    ServiceFault: ServiceFaultSchema,
    Timestamp: TimestampSchema,
  })
  .post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.GetQualificationScore',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetMturkrequesterservicev20170117GetqualificationscoreModel.GetQualificationScoreHeaders,
      body: 'GetQualificationScoreRequest',
      response: { 200: 'GetQualificationScoreResponse', 480: 'ServiceFault', 481: 'RequestError' },
      detail: {
        tags: [],
        description:
          "<p> The <code>GetQualificationScore</code> operation returns the value of a Worker's Qualification for a given Qualification type. </p> <p> To get a Worker's Qualification, you must know the Worker's ID. The Worker's ID is included in the assignment data returned by the <code>ListAssignmentsForHIT</code> operation. </p> <p>Only the owner of a Qualification type can query the value of a Worker's Qualification of that type.</p>",
        operationId: 'GetQualificationScore',
      },
    },
  )

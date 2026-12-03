import { Elysia } from 'elysia'
import {
  BooleanSchema,
  ComparatorSchema,
  CountryParametersSchema,
  CreateHITTypeRequestSchema,
  CreateHITTypeResponseSchema,
  CurrencyAmountSchema,
  EntityIdSchema,
  HITAccessActionsSchema,
  IntegerSchema,
  IntegerListSchema,
  LocaleSchema,
  LocaleListSchema,
  LongSchema,
  QualificationRequirementSchema,
  QualificationRequirementListSchema,
  RequestErrorSchema,
  ServiceFaultSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetMturkrequesterservicev20170117CreatehittypeModel } from './model'

export const xAmzTargetMturkrequesterservicev20170117Createhittype = new Elysia()
  .model({
    Boolean: BooleanSchema,
    Comparator: ComparatorSchema,
    CountryParameters: CountryParametersSchema,
    CreateHITTypeRequest: CreateHITTypeRequestSchema,
    CreateHITTypeResponse: CreateHITTypeResponseSchema,
    CurrencyAmount: CurrencyAmountSchema,
    EntityId: EntityIdSchema,
    HITAccessActions: HITAccessActionsSchema,
    Integer: IntegerSchema,
    IntegerList: IntegerListSchema,
    Locale: LocaleSchema,
    LocaleList: LocaleListSchema,
    Long: LongSchema,
    QualificationRequirement: QualificationRequirementSchema,
    QualificationRequirementList: QualificationRequirementListSchema,
    RequestError: RequestErrorSchema,
    ServiceFault: ServiceFaultSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITType', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetMturkrequesterservicev20170117CreatehittypeModel.CreateHITTypeHeaders,
    body: 'CreateHITTypeRequest',
    response: { 200: 'CreateHITTypeResponse', 480: 'ServiceFault', 481: 'RequestError' },
    detail: {
      tags: [],
      description:
        ' The <code>CreateHITType</code> operation creates a new HIT type. This operation allows you to define a standard set of HIT properties to use when creating HITs. If you register a HIT type with values that match an existing HIT type, the HIT type ID of the existing type will be returned. ',
      operationId: 'CreateHITType',
    },
  })

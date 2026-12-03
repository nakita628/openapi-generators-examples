import { Elysia } from 'elysia'
import {
  CustomSchema,
  IdSchema,
  IdReadOnlySchema,
  LabelSchema,
  LocationSchema,
  LocationRuleSchema,
  LocationRuleParametersSchema,
  LocationRuleTypeSchema,
  LocationRuleUpdateSchema,
  MetadataSchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  RuleEnabledSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
  UrlSchema,
} from '../../components/schemas'
import { LocationrulesModel } from './model'

export const locationrules = new Elysia()
  .model({
    Custom: CustomSchema,
    Id: IdSchema,
    IdReadOnly: IdReadOnlySchema,
    Label: LabelSchema,
    Location: LocationSchema,
    LocationRule: LocationRuleSchema,
    LocationRuleParameters: LocationRuleParametersSchema,
    LocationRuleType: LocationRuleTypeSchema,
    LocationRuleUpdate: LocationRuleUpdateSchema,
    Metadata: MetadataSchema,
    ResponseDefaultResource: ResponseDefaultResourceSchema,
    ResponseEnvelope: ResponseEnvelopeSchema,
    RuleEnabled: RuleEnabledSchema,
    TimeCreated: TimeCreatedSchema,
    TimeUpdated: TimeUpdatedSchema,
    Url: UrlSchema,
  })
  .get('/locationrules', ({ query }) => { throw new Error('Not implemented') }, {
    query: LocationrulesModel.getLocationRulesQuery,
    response: { 200: LocationrulesModel.getLocationRulesResponse200 },
    detail: {
      tags: ['locationrules'],
      summary: 'Get all location rules',
      operationId: 'getLocationRules',
    },
  })
  .post('/locationrules', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LocationRuleUpdate',
    response: { 200: 'ResponseDefaultResource' },
    detail: {
      tags: ['locationrules'],
      summary: 'Create location rule',
      operationId: 'addLocationRule',
    },
  })
  .get('/locationrules/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LocationrulesModel.getLocationRuleByIdParams,
    response: { 200: 'LocationRule' },
    detail: {
      tags: ['locationrules'],
      summary: 'Get location rule',
      operationId: 'getLocationRuleById',
    },
  })
  .put('/locationrules/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LocationrulesModel.updateLocationRuleParams,
    body: 'LocationRuleUpdate',
    response: { 200: 'ResponseDefaultResource' },
    detail: {
      tags: ['locationrules'],
      summary: 'Update existing location rule',
      operationId: 'updateLocationRule',
    },
  })
  .delete('/locationrules/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LocationrulesModel.deleteLocationRuleParams,
    response: { 200: 'ResponseDefaultResource' },
    detail: {
      tags: ['locationrules'],
      summary: 'Delete location rule',
      operationId: 'deleteLocationRule',
    },
  })

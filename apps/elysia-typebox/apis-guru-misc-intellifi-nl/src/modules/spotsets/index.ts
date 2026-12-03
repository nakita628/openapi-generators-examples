import { Elysia } from 'elysia'
import {
  IdSchema,
  IdReadOnlySchema,
  ItemProtocolSchema,
  ItemTypeSchema,
  ResponseDefaultResourceSchema,
  SpotSetSchema,
  SpotSetBaseSchema,
  SpotSetCreateSchema,
  SpotSetTypeAnySchema,
  SpotSetTypeAreacodeSchema,
  SpotSetTypeCodelengthSchema,
  SpotSetTypeCodemaskSchema,
  SpotSetTypeCoderangeSchema,
  SpotSetTypeExtendedSchema,
  SpotSetTypeListSchema,
  SpotSetTypeProtocolSchema,
  SpotSetTypeTechnologySchema,
  SpotSetTypeTypeSchema,
  SpotSetUpdateSchema,
  TechnologySchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
  UrlSchema,
} from '../../components/schemas'
import { SpotsetsModel } from './model'

export const spotsets = new Elysia()
  .model({
    Id: IdSchema,
    IdReadOnly: IdReadOnlySchema,
    ItemProtocol: ItemProtocolSchema,
    ItemType: ItemTypeSchema,
    ResponseDefaultResource: ResponseDefaultResourceSchema,
    SpotSet: SpotSetSchema,
    SpotSetBase: SpotSetBaseSchema,
    SpotSetCreate: SpotSetCreateSchema,
    SpotSetTypeAny: SpotSetTypeAnySchema,
    SpotSetTypeAreacode: SpotSetTypeAreacodeSchema,
    SpotSetTypeCodelength: SpotSetTypeCodelengthSchema,
    SpotSetTypeCodemask: SpotSetTypeCodemaskSchema,
    SpotSetTypeCoderange: SpotSetTypeCoderangeSchema,
    SpotSetTypeExtended: SpotSetTypeExtendedSchema,
    SpotSetTypeList: SpotSetTypeListSchema,
    SpotSetTypeProtocol: SpotSetTypeProtocolSchema,
    SpotSetTypeTechnology: SpotSetTypeTechnologySchema,
    SpotSetTypeType: SpotSetTypeTypeSchema,
    SpotSetUpdate: SpotSetUpdateSchema,
    Technology: TechnologySchema,
    TimeCreated: TimeCreatedSchema,
    TimeUpdated: TimeUpdatedSchema,
    Url: UrlSchema,
  })
  .get('/spotsets', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SpotSet' },
    detail: { tags: ['spotsets'], summary: 'Get spotsets', operationId: 'getSpotsets' },
  })
  .post('/spotsets', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SpotSetCreate',
    response: { 201: 'ResponseDefaultResource' },
    detail: { tags: ['spotsets'], summary: 'Create spotset', operationId: 'postSpotsets' },
  })
  .get('/spotsets/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpotsetsModel.getSpotsetsByIdParams,
    response: { 200: 'SpotSet' },
    detail: { tags: ['spotsets'], summary: 'Get spotset', operationId: 'getSpotsetsById' },
  })
  .put('/spotsets/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpotsetsModel.putSpotsetsByIdParams,
    body: 'SpotSetUpdate',
    response: { 200: 'ResponseDefaultResource' },
    detail: {
      tags: ['spotsets'],
      summary: 'Update existing spotset',
      operationId: 'putSpotsetsById',
    },
  })

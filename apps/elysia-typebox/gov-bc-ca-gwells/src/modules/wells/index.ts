import { Elysia } from 'elysia'
import {
  CasingSchema,
  DecommissionDescriptionSchema,
  LinerPerforationSchema,
  LithologyDescriptionSchema,
  OrganizationNameListSchema,
  PersonBasicSchema,
  ScreenSchema,
  WellDetailSchema,
  WellListSchema,
  WellTagSearchSchema,
} from '../../components/schemas'
import { WellsModel } from './model'

export const wells = new Elysia()
  .model({
    Casing: CasingSchema,
    DecommissionDescription: DecommissionDescriptionSchema,
    LinerPerforation: LinerPerforationSchema,
    LithologyDescription: LithologyDescriptionSchema,
    OrganizationNameList: OrganizationNameListSchema,
    PersonBasic: PersonBasicSchema,
    Screen: ScreenSchema,
    WellDetail: WellDetailSchema,
    WellList: WellListSchema,
    WellTagSearch: WellTagSearchSchema,
  })
  .get('/wells', ({ query }) => { throw new Error('Not implemented') }, {
    query: WellsModel.wells_listQuery,
    response: { 200: WellsModel.wells_listResponse200 },
    detail: { tags: ['wells'], description: 'returns a list of wells', operationId: 'wells_list' },
  })
  .get('/wells/tags', ({ query }) => { throw new Error('Not implemented') }, {
    query: WellsModel.wells_tags_listQuery,
    response: { 200: WellsModel.wells_tags_listResponse200 },
    detail: {
      tags: ['wells'],
      description: 'seach for wells by tag or owner',
      operationId: 'wells_tags_list',
    },
  })
  .get('/wells/:well_tag_number/files', ({ params }) => { throw new Error('Not implemented') }, {
    params: WellsModel.wells_files_listParams,
    response: { 200: WellsModel.wells_files_listResponse200 },
    detail: {
      tags: ['wells'],
      description: 'list files found for the well identified in the uri',
      operationId: 'wells_files_list',
    },
  })
  .get('/wells/:well_tag_number', ({ params }) => { throw new Error('Not implemented') }, {
    params: WellsModel.wells_readParams,
    response: { 200: 'WellDetail' },
    detail: {
      tags: ['wells'],
      description: 'Return well detail.\nThis view is open to all, and has no permissions.',
      operationId: 'wells_read',
    },
  })

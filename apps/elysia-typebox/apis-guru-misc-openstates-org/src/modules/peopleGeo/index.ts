import { Elysia } from 'elysia'
import {
  AltIdentifierSchema,
  AltNameSchema,
  CompactJurisdictionSchema,
  CurrentRoleSchema,
  HTTPValidationErrorSchema,
  JurisdictionClassificationSchema,
  LinkSchema,
  OfficeSchema,
  OrgClassificationSchema,
  PaginationMetaSchema,
  PersonSchema,
  PersonListSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { PeopleGeoModel } from './model'

export const peopleGeo = new Elysia()
  .model({
    AltIdentifier: AltIdentifierSchema,
    AltName: AltNameSchema,
    CompactJurisdiction: CompactJurisdictionSchema,
    CurrentRole: CurrentRoleSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    JurisdictionClassification: JurisdictionClassificationSchema,
    Link: LinkSchema,
    Office: OfficeSchema,
    OrgClassification: OrgClassificationSchema,
    PaginationMeta: PaginationMetaSchema,
    Person: PersonSchema,
    PersonList: PersonListSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/people.geo', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: PeopleGeoModel.people_geo_people_geo_getQuery,
    headers: PeopleGeoModel.people_geo_people_geo_getHeaders,
    response: { 200: 'PersonList', 422: 'HTTPValidationError' },
    detail: {
      tags: ['people'],
      summary: 'People Geo',
      description:
        'Get list of people currently representing a given location.\n\n**Note:** Currently limited to state legislators and US Congress.  Governors & mayors are not included.',
      operationId: 'people_geo_people_geo_get',
    },
  })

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
import { PeopleModel } from './model'

export const people = new Elysia()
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
  .get('/people', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: PeopleModel.people_search_people_getQuery,
    headers: PeopleModel.people_search_people_getHeaders,
    response: { 200: 'PersonList', 422: 'HTTPValidationError' },
    detail: {
      tags: ['people'],
      summary: 'People Search',
      description:
        'Get list of people matching selected criteria.\n\nMust provide either **jurisdiction**, **name**, or one or more **id** parameters.',
      operationId: 'people_search_people_get',
    },
  })

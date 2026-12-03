import { Elysia } from 'elysia'
import {
  AngleUnitsSchema,
  ContactDataSchema,
  ContactListSchema,
  ContactStatusSchema,
  DependencyExceptionSchema,
  DoubleSchema,
  ElevationSchema,
  InvalidParameterExceptionSchema,
  ListContactsResponseSchema,
  MissionProfileArnSchema,
  PaginationTokenSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  TagsMapSchema,
  TimestampSchema,
  UuidSchema,
  SatelliteArnSchema,
} from '../../components/schemas'
import { ContactsModel } from './model'

export const contacts = new Elysia()
  .model({
    AngleUnits: AngleUnitsSchema,
    ContactData: ContactDataSchema,
    ContactList: ContactListSchema,
    ContactStatus: ContactStatusSchema,
    DependencyException: DependencyExceptionSchema,
    Double: DoubleSchema,
    Elevation: ElevationSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListContactsResponse: ListContactsResponseSchema,
    MissionProfileArn: MissionProfileArnSchema,
    PaginationToken: PaginationTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    TagsMap: TagsMapSchema,
    Timestamp: TimestampSchema,
    Uuid: UuidSchema,
    SatelliteArn: SatelliteArnSchema,
  })
  .post('/contacts', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ContactsModel.ListContactsQuery,
    headers: ContactsModel.ListContactsHeaders,
    body: ContactsModel.ListContactsBody,
    response: {
      200: 'ListContactsResponse',
      480: 'InvalidParameterException',
      481: 'DependencyException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of contacts.</p> <p>If <code>statusList</code> contains AVAILABLE, the request must include <code>groundStation</code>, <code>missionprofileArn</code>, and <code>satelliteArn</code>. </p>',
      operationId: 'ListContacts',
    },
  })

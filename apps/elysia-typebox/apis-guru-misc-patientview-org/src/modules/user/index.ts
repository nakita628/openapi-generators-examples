import { Elysia, t } from 'elysia'
import {
  ContactPointSchema,
  ContactPointTypeSchema,
  FeatureSchema,
  GroupSchema,
  GroupFeatureSchema,
  LinkSchema,
  LocationSchema,
  LookupSchema,
  LookupTypeSchema,
  ObservationHeadingSchema,
  ObservationHeadingGroupSchema,
} from '../../components/schemas'
import { UserModel } from './model'

export const user = new Elysia()
  .model({
    ContactPoint: ContactPointSchema,
    ContactPointType: ContactPointTypeSchema,
    Feature: FeatureSchema,
    Group: GroupSchema,
    GroupFeature: GroupFeatureSchema,
    Link: LinkSchema,
    Location: LocationSchema,
    Lookup: LookupSchema,
    LookupType: LookupTypeSchema,
    ObservationHeading: ObservationHeadingSchema,
    ObservationHeadingGroup: ObservationHeadingGroupSchema,
  })
  .get('/user/:userId/availableobservationheadings', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.getAvailableObservationHeadingsParams,
    response: {
      200: UserModel.getAvailableObservationHeadingsResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['observation-heading-controller'],
      summary: 'Get Available Observations Types For a User',
      description:
        'Given a User ID retrieve a list of available observation types for that user (where they have observation data).',
      operationId: 'getAvailableObservationHeadings',
    },
  })
  .get('/user/:userId/observations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserModel.getObservationsByCodesParams,
    query: UserModel.getObservationsByCodesQuery,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['observation-controller'],
      summary: 'Get Observations of Multiple Types For a User',
      description: 'Given a User ID and search parameters, retrieve a page of observations.',
      operationId: 'getObservationsByCodes',
    },
  })
  .get('/user/:userId/observations/:code', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.getObservationsByCodeParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['observation-controller'],
      summary: 'Get Observations of a Certain Type For a User',
      description: 'Given a User ID and observation code, retrieve all observations.',
      operationId: 'getObservationsByCode',
    },
  })
  .get('/user/:userId/observations/:code/patiententered', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.getPatientEnteredObservationsByCodeParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['observation-controller'],
      summary: 'Get patient entered Observations of a Certain Type For a User',
      description: 'Given a User ID and observation code, retrieve patient entered observations.',
      operationId: 'getPatientEnteredObservationsByCode',
    },
  })
  .get('/user/:userId/patiententeredobservationheadings', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.getPatientEnteredObservationHeadingsParams,
    response: {
      200: UserModel.getPatientEnteredObservationHeadingsResponse200,
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['observation-heading-controller'],
      summary: 'Get Available Patient Entered Observations Types For a User',
      description:
        'Given a User ID retrieve a list of available observation types for that user (where they have patient entered observation data).',
      operationId: 'getPatientEnteredObservationHeadings',
    },
  })

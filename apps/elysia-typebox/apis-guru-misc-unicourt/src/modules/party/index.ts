import { Elysia } from 'elysia'
import {
  AddressSchema,
  AttorneyRepresentationTypeSchema,
  ContactSchema,
  EmailSchema,
  ExceptionSchema,
  PartySchema,
  PartyAttorneyAssociationSchema,
  PartyAttorneyAssociationsSchema,
  PartyRoleSchema,
  PhoneSchema,
  PossibleNormPartySchema,
} from '../../components/schemas'
import { PartyModel } from './model'

export const party = new Elysia()
  .model({
    Address: AddressSchema,
    AttorneyRepresentationType: AttorneyRepresentationTypeSchema,
    Contact: ContactSchema,
    Email: EmailSchema,
    Exception: ExceptionSchema,
    Party: PartySchema,
    PartyAttorneyAssociation: PartyAttorneyAssociationSchema,
    PartyAttorneyAssociations: PartyAttorneyAssociationsSchema,
    PartyRole: PartyRoleSchema,
    Phone: PhoneSchema,
    PossibleNormParty: PossibleNormPartySchema,
  })
  .get('/party/:partyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PartyModel.getPartyByIdParams,
    response: { 200: 'Party', 404: 'Exception', 451: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Case Docket API'],
      summary: 'Gets details for a requested Party ID.',
      description: 'Retrieve the party with the specified partyId value.',
      operationId: 'getPartyById',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/party/:partyId/associatedAttorneys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PartyModel.getPartyAssociatedAttorneysParams,
    query: PartyModel.getPartyAssociatedAttorneysQuery,
    response: {
      200: 'PartyAttorneyAssociations',
      400: 'Exception',
      404: 'Exception',
      451: 'Exception',
      500: 'Exception',
    },
    detail: {
      tags: ['Case Docket API'],
      summary: 'Gets Associated Attorney details for a requested Party ID.',
      description: 'Retrieve the attorneys in the case with the specified partyId value.',
      operationId: 'getPartyAssociatedAttorneys',
      security: [{ bearerAuth: [] }],
    },
  })

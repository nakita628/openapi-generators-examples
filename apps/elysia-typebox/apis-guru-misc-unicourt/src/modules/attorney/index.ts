import { Elysia } from 'elysia'
import {
  AddressSchema,
  AttorneySchema,
  AttorneyLawFirmSchema,
  AttorneyTypeSchema,
  ContactSchema,
  EmailSchema,
  ExceptionSchema,
  PartyAttorneyAssociationSchema,
  PartyAttorneyAssociationsSchema,
  PhoneSchema,
  PossibleNormAttorneySchema,
  PossibleNormLawFirmSchema,
} from '../../components/schemas'
import { AttorneyModel } from './model'

export const attorney = new Elysia()
  .model({
    Address: AddressSchema,
    Attorney: AttorneySchema,
    AttorneyLawFirm: AttorneyLawFirmSchema,
    AttorneyType: AttorneyTypeSchema,
    Contact: ContactSchema,
    Email: EmailSchema,
    Exception: ExceptionSchema,
    PartyAttorneyAssociation: PartyAttorneyAssociationSchema,
    PartyAttorneyAssociations: PartyAttorneyAssociationsSchema,
    Phone: PhoneSchema,
    PossibleNormAttorney: PossibleNormAttorneySchema,
    PossibleNormLawFirm: PossibleNormLawFirmSchema,
  })
  .get('/attorney/:attorneyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AttorneyModel.getAttorneyByIdParams,
    response: { 200: 'Attorney', 404: 'Exception', 451: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Case Docket API'],
      summary: 'Gets details for a requested Attorney ID.',
      description: 'Retrieve the attorney with the specified attorneyId value.',
      operationId: 'getAttorneyById',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/attorney/:attorneyId/associatedParties', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AttorneyModel.getAttorneyAssociatedPartiesParams,
    query: AttorneyModel.getAttorneyAssociatedPartiesQuery,
    response: {
      200: 'PartyAttorneyAssociations',
      400: 'Exception',
      404: 'Exception',
      451: 'Exception',
      500: 'Exception',
    },
    detail: {
      tags: ['Case Docket API'],
      summary: 'Gets Associated Party details for a requested Attorney ID.',
      description:
        'Retrieve the parties represented by the attorney with the specified attorneyId value.',
      operationId: 'getAttorneyAssociatedParties',
      security: [{ bearerAuth: [] }],
    },
  })

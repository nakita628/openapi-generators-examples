import { Elysia, t } from 'elysia'
import { CompanySchema, ErrorModelSchema } from '../../components/schemas'
import { CompaniesModel } from './model'

export const companies = new Elysia()
  .model({ Company: CompanySchema, ErrorModel: ErrorModelSchema })
  .get('/companies', ({ query }) => { throw new Error('Not implemented') }, {
    query: CompaniesModel.getCompaniesQuery,
    response: {
      200: CompaniesModel.getCompaniesResponse200,
      400: CompaniesModel.getCompaniesResponse400,
    },
    detail: {
      tags: ['Companies'],
      summary: 'Get all Companies',
      description:
        'Retrieve a paginated list of companies with optional filtering, sorting, and search capabilities. Results are sorted by creation date in descending order by default, and can be filtered by attributes, linked contacts, linked deals, or modification/creation timestamps.',
      operationId: 'getCompanies',
    },
  })
  .post('/companies', ({ body }) => { throw new Error('Not implemented') }, {
    body: CompaniesModel.postCompaniesBody,
    response: {
      200: CompaniesModel.postCompaniesResponse200,
      400: CompaniesModel.postCompaniesResponse400,
    },
    detail: {
      tags: ['Companies'],
      summary: 'Create a company',
      description:
        'Create a new CRM company with the specified name, attributes, and optional associations to contacts and deals. The company name is required, and you can optionally provide a country code when a phone number attribute is included.',
      operationId: 'postCompanies',
    },
  })
  .post('/companies/import', ({ body }) => { throw new Error('Not implemented') }, {
    body: CompaniesModel.postCompaniesImportBody,
    response: {
      200: CompaniesModel.postCompaniesImportResponse200,
      400: CompaniesModel.postCompaniesImportResponse400,
    },
    detail: {
      tags: ['Companies'],
      summary: 'Import companies(creation and updation)',
      description: 'Import companies from a CSV file with mapping options.',
      operationId: 'postCompaniesImport',
    },
  })
  .patch('/companies/link-unlink/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.patchCompaniesLinkUnlinkByIdParams,
    body: CompaniesModel.patchCompaniesLinkUnlinkByIdBody,
    response: { 204: t.Void(), 400: CompaniesModel.patchCompaniesLinkUnlinkByIdResponse400 },
    detail: {
      tags: ['Companies'],
      summary: 'Link and Unlink company with contact and deal',
      description:
        'Link or unlink contacts and deals with a specific company in a single request. You can simultaneously link new contacts/deals and unlink existing ones by providing the respective ID arrays in the request body.',
      operationId: 'patchCompaniesLinkUnlinkById',
    },
  })
  .get('/companies/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCompaniesByIdParams,
    response: {
      200: 'Company',
      400: CompaniesModel.getCompaniesByIdResponse400,
      404: 'ErrorModel',
    },
    detail: {
      tags: ['Companies'],
      summary: 'Get a company',
      description:
        'Retrieve the full details of a single company by its identifier, including its attributes, linked contacts, and linked deals. Returns a 404 error if the company does not exist, or a 403 error if the user lacks permission to view the company.',
      operationId: 'getCompaniesById',
    },
  })
  .delete('/companies/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.deleteCompaniesByIdParams,
    response: {
      204: t.Void(),
      400: CompaniesModel.deleteCompaniesByIdResponse400,
      404: 'ErrorModel',
    },
    detail: {
      tags: ['Companies'],
      summary: 'Delete a company',
      description:
        'Permanently delete a company by its identifier. The requesting user must be the company owner or have manage permission on companies; otherwise, a 403 Forbidden error is returned.',
      operationId: 'deleteCompaniesById',
    },
  })
  .patch('/companies/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.patchCompaniesByIdParams,
    body: CompaniesModel.patchCompaniesByIdBody,
    response: {
      200: 'Company',
      400: CompaniesModel.patchCompaniesByIdResponse400,
      404: 'ErrorModel',
    },
    detail: {
      tags: ['Companies'],
      summary: 'Update a company',
      description:
        "Update an existing company''s attributes, name, linked contacts, or linked deals. Note that passing `linkedContactsIds` or `linkedDealsIds` replaces the entire list of associations, so omitted IDs will be removed. The company name cannot be set to an empty string.",
      operationId: 'patchCompaniesById',
    },
  })

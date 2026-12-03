import { Elysia, t } from 'elysia'
import { ProvidersModel } from './model'

export const providers = new Elysia()
  .get('/providers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ProvidersModel.GetProvidersByUserQuery,
    headers: ProvidersModel.GetProvidersByUserHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetProvidersByUserResponse400,
      401: ProvidersModel.GetProvidersByUserResponse401,
      403: ProvidersModel.GetProvidersByUserResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Provider'],
      summary: 'List of providers',
      description:
        '__Activity name :__ GetProvidersByUser\n\nGet a list of all providers accessible to the current user.\nNote: With the current functioning of Loket, the list will always contain 1 provider.\n\nNote: This endpoint is typically not relevant for most external parties, as the GetEmployerByUser endpoint will be much more relevant as starting point.\n',
      operationId: 'GetProvidersByUser',
    },
  })
  .put('/providers/applicationsets/:applicationSetId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PutProviderApplicationSetByApplicationSetIdParams,
    headers: ProvidersModel.PutProviderApplicationSetByApplicationSetIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.PutProviderApplicationSetByApplicationSetIdResponse400,
      401: ProvidersModel.PutProviderApplicationSetByApplicationSetIdResponse401,
      403: ProvidersModel.PutProviderApplicationSetByApplicationSetIdResponse403,
      404: t.Void(),
      409: ProvidersModel.PutProviderApplicationSetByApplicationSetIdResponse409,
      500: t.Void(),
    },
    detail: {
      tags: ['Applicationsets'],
      summary: 'Edit the details of an applicationset',
      description:
        '__Activity name:__ PutProviderApplicationSetByApplicationSetId\n\n\n Edit the details for an applicationset.\n',
      operationId: 'PutProviderApplicationSetByApplicationSetId',
    },
  })
  .delete('/providers/applicationsets/:applicationSetId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.DeleteProviderApplicationSetByApplicationSetIdParams,
    headers: ProvidersModel.DeleteProviderApplicationSetByApplicationSetIdHeaders,
    response: {
      200: ProvidersModel.DeleteProviderApplicationSetByApplicationSetIdResponse200,
      400: ProvidersModel.DeleteProviderApplicationSetByApplicationSetIdResponse400,
      401: ProvidersModel.DeleteProviderApplicationSetByApplicationSetIdResponse401,
      403: ProvidersModel.DeleteProviderApplicationSetByApplicationSetIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Applicationsets'],
      summary: 'Delete a specific applicationset',
      description:
        '__Activity name:__ DeleteProviderApplicationSetByApplicationSetId\n\nDelete an applicationset for the provider\n',
      operationId: 'DeleteProviderApplicationSetByApplicationSetId',
    },
  })
  .get('/providers/authorizationsets/:authorizationsetid', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetAuthorizationSetsByAuthorizationSetIdParams,
    query: ProvidersModel.GetAuthorizationSetsByAuthorizationSetIdQuery,
    headers: ProvidersModel.GetAuthorizationSetsByAuthorizationSetIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetAuthorizationSetsByAuthorizationSetIdResponse400,
      401: ProvidersModel.GetAuthorizationSetsByAuthorizationSetIdResponse401,
      403: ProvidersModel.GetAuthorizationSetsByAuthorizationSetIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Authorization sets'],
      summary: 'Details of a authorization set',
      description:
        '__Activity name :__ GetAuthorizationSetsByAuthorizationSetId \n\n\n Details of an authorization set. \n',
      operationId: 'GetAuthorizationSetsByAuthorizationSetId',
    },
  })
  .delete('/providers/emailidentities/:emailIdentityId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.DeleteEmailIdentityByEmailIdentityIdParams,
    headers: ProvidersModel.DeleteEmailIdentityByEmailIdentityIdHeaders,
    response: {
      200: ProvidersModel.DeleteEmailIdentityByEmailIdentityIdResponse200,
      400: ProvidersModel.DeleteEmailIdentityByEmailIdentityIdResponse400,
      401: ProvidersModel.DeleteEmailIdentityByEmailIdentityIdResponse401,
      403: ProvidersModel.DeleteEmailIdentityByEmailIdentityIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['EmailIdentities'],
      summary: 'Delete an EmailIdentity for a provider',
      description:
        "__Activity name:__ DeleteEmailIdentityByEmailIdentityId\n    \n\nDelete an EmailIdentity for a provider. An EmailIdentity can only be deleted when it's not used in an emailTemplate.\n",
      operationId: 'DeleteEmailIdentityByEmailIdentityId',
    },
  })
  .post('/providers/emailidentities/:emailIdentityId/sendtestemail', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PostSendProviderTestemailByEmailIdentityIdParams,
    headers: ProvidersModel.PostSendProviderTestemailByEmailIdentityIdHeaders,
    response: {
      201: t.Void(),
      400: ProvidersModel.PostSendProviderTestemailByEmailIdentityIdResponse400,
      401: ProvidersModel.PostSendProviderTestemailByEmailIdentityIdResponse401,
      403: ProvidersModel.PostSendProviderTestemailByEmailIdentityIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['EmailIdentities'],
      summary: 'Provider emailIdentity test email',
      description:
        '__Activity name:__ PostSendProviderTestemailByEmailIdentityId\n    \n\nSend an email to test the email identity configuration. \n',
      operationId: 'PostSendProviderTestemailByEmailIdentityId',
    },
  })
  .get('/providers/employers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ProvidersModel.GetEmployersByUserIdQuery,
    headers: ProvidersModel.GetEmployersByUserIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetEmployersByUserIdResponse400,
      401: ProvidersModel.GetEmployersByUserIdResponse401,
      403: ProvidersModel.GetEmployersByUserIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employer'],
      summary: 'List of employers',
      description:
        "__Activity name :__ GetEmployersByUserId\n\nGet a list of all employers accessible to the current user\n\nPlease note the following general remark regarding the Loket API. If an id is required as a path parameter, in almost all cases the UUID of the specific resource should be used. In the employer resource this corresponds to the the 'id' field, as is typical. (so do NOT use employerNumber as your path parameter for any following requests)\n",
      operationId: 'GetEmployersByUserId',
    },
  })
  .patch('/providers/employers/announcements', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ProvidersModel.PatchAnnouncementsHeaders,
    body: ProvidersModel.PatchAnnouncementsBody,
    response: {
      200: t.Void(),
      400: ProvidersModel.PatchAnnouncementsResponse400,
      401: ProvidersModel.PatchAnnouncementsResponse401,
      403: ProvidersModel.PatchAnnouncementsResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Announcement'],
      summary: 'Mark one or more announcements as read.',
      description:
        '__Activity name :__ PatchAnnouncementsByEmployerId\n\nMark announcements as read\n',
      operationId: 'PatchAnnouncements',
    },
  })
  .get(
    '/providers/employers/benefitinkindtypes/:benefitInKindTypeId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetBenefitInKindTypeByBenefitInKindTypeIdParams,
      query: ProvidersModel.GetBenefitInKindTypeByBenefitInKindTypeIdQuery,
      headers: ProvidersModel.GetBenefitInKindTypeByBenefitInKindTypeIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetBenefitInKindTypeByBenefitInKindTypeIdResponse400,
        401: ProvidersModel.GetBenefitInKindTypeByBenefitInKindTypeIdResponse401,
        403: ProvidersModel.GetBenefitInKindTypeByBenefitInKindTypeIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Benefit in kind type'],
        summary: 'Details of an benefit in kind type',
        description:
          '__Activity name :__ GetBenefitInKindTypeByBenefitInKindTypeId\n\nGet the details of an benefit in kind type\n',
        operationId: 'GetBenefitInKindTypeByBenefitInKindTypeId',
      },
    },
  )
  .put(
    '/providers/employers/benefitinkindtypes/:benefitInKindTypeId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutBenefitInKindTypeByBenefitInKindTypeIdParams,
      headers: ProvidersModel.PutBenefitInKindTypeByBenefitInKindTypeIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutBenefitInKindTypeByBenefitInKindTypeIdResponse400,
        401: ProvidersModel.PutBenefitInKindTypeByBenefitInKindTypeIdResponse401,
        403: ProvidersModel.PutBenefitInKindTypeByBenefitInKindTypeIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutBenefitInKindTypeByBenefitInKindTypeIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Benefit in kind type'],
        summary: 'Edit an benefit in kind type record',
        description: '__Activity name :__ PutBenefitInKindTypeByBenefitInKindTypeId\n',
        operationId: 'PutBenefitInKindTypeByBenefitInKindTypeId',
      },
    },
  )
  .delete(
    '/providers/employers/benefitinkindtypes/:benefitInKindTypeId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteBenefitInKindTypeByBenefitInKindTypeIdParams,
      headers: ProvidersModel.DeleteBenefitInKindTypeByBenefitInKindTypeIdHeaders,
      response: {
        200: ProvidersModel.DeleteBenefitInKindTypeByBenefitInKindTypeIdResponse200,
        400: ProvidersModel.DeleteBenefitInKindTypeByBenefitInKindTypeIdResponse400,
        401: ProvidersModel.DeleteBenefitInKindTypeByBenefitInKindTypeIdResponse401,
        403: ProvidersModel.DeleteBenefitInKindTypeByBenefitInKindTypeIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Benefit in kind type'],
        summary: 'Delete an benefit in kind type record',
        description:
          '__Activity name :__ DeleteBenefitInKindTypeByBenefitInKindTypeId\n\nDelete an existing benefit in kind type record\n',
        operationId: 'DeleteBenefitInKindTypeByBenefitInKindTypeId',
      },
    },
  )
  .patch(
    '/providers/employers/conceptemployees/import/:payrollAdministrationId',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PatchImportConceptEmployeesByPayrollAdministrationIdParams,
      query: ProvidersModel.PatchImportConceptEmployeesByPayrollAdministrationIdQuery,
      headers: ProvidersModel.PatchImportConceptEmployeesByPayrollAdministrationIdHeaders,
      body: ProvidersModel.PatchImportConceptEmployeesByPayrollAdministrationIdBody,
      response: {
        200: t.Void(),
        400: ProvidersModel.PatchImportConceptEmployeesByPayrollAdministrationIdResponse400,
        401: ProvidersModel.PatchImportConceptEmployeesByPayrollAdministrationIdResponse401,
        403: ProvidersModel.PatchImportConceptEmployeesByPayrollAdministrationIdResponse403,
        404: t.Void(),
        413: t.Void(),
        415: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Import'],
        summary: 'Import concept employees via a file',
        description:
          '__Activity name :__ PatchImportConceptEmployeesByPayrollAdministrationId\n\n__Metadata:__ No metadata\n\nCurrently supported file is the payroll tax return XML (year 2022 or later).\n',
        operationId: 'PatchImportConceptEmployeesByPayrollAdministrationId',
      },
    },
  )
  .get(
    '/providers/employers/conceptemployees/metadata/payrollAdministration/:payrollAdministrationId/payScale/:payscaleKey/paygrade/:paygradeKey',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params:
        ProvidersModel.GetConceptEmployeePayGradeMetaDataByPayrollAdministrationIdAndPayscaleKeyAndPayGradeKeyParams,
      query:
        ProvidersModel.GetConceptEmployeePayGradeMetaDataByPayrollAdministrationIdAndPayscaleKeyAndPayGradeKeyQuery,
      headers:
        ProvidersModel.GetConceptEmployeePayGradeMetaDataByPayrollAdministrationIdAndPayscaleKeyAndPayGradeKeyHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Paygrade'],
        summary: 'Paygrade metadata for concept employee',
        description:
          '__Activity name :__ GetConceptEmployeePayGradeMetaDataByPayrollAdministrationIdAndPayscaleKeyAndPayGradeKey\n\nAcquire data on a specific paygrade, this consists of a list of paygrade values and their respective startDates.\n\nIf a valid `date` parameter is included in the call, the list will consists of one item that is applicable for that date.\n',
        operationId:
          'GetConceptEmployeePayGradeMetaDataByPayrollAdministrationIdAndPayscaleKeyAndPayGradeKey',
      },
    },
  )
  .get(
    '/providers/employers/conceptemployees/minimized/:conceptEmployeeId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetConceptEmployeeMinimizedByConceptEmployeeIdParams,
      headers: ProvidersModel.GetConceptEmployeeMinimizedByConceptEmployeeIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetConceptEmployeeMinimizedByConceptEmployeeIdResponse400,
        401: ProvidersModel.GetConceptEmployeeMinimizedByConceptEmployeeIdResponse401,
        403: ProvidersModel.GetConceptEmployeeMinimizedByConceptEmployeeIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Concept employee'],
        summary: 'Details of a concept employee with fewer fields.',
        description:
          '__Activity name :__ GetConceptEmployeeMinimizedByConceptEmployeeId\n\n\n Get the details of a concept employee with fewer fields\n',
        operationId: 'GetConceptEmployeeMinimizedByConceptEmployeeId',
      },
    },
  )
  .put(
    '/providers/employers/conceptemployees/minimized/:conceptEmployeeId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutConceptEmployeeMinizedByConceptEmployeeIdParams,
      headers: ProvidersModel.PutConceptEmployeeMinizedByConceptEmployeeIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutConceptEmployeeMinizedByConceptEmployeeIdResponse400,
        401: ProvidersModel.PutConceptEmployeeMinizedByConceptEmployeeIdResponse401,
        403: ProvidersModel.PutConceptEmployeeMinizedByConceptEmployeeIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutConceptEmployeeMinizedByConceptEmployeeIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Concept employee'],
        summary: 'Edit the details of a concept employee with fewer fields.',
        description:
          '__Activity name :__ PutConceptEmployeeMinimizedByConceptEmployeeId\n\nEdit the details of a concept employee with fewer fields.\n\n* Possible options (metadata) for generic fields of the type "metadata" can be acquired (GET) by adding `/metadata` to the URL.\n',
        operationId: 'PutConceptEmployeeMinizedByConceptEmployeeId',
      },
    },
  )
  .get('/providers/employers/conceptemployees/:conceptEmployeeId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetConceptEmployeeByConceptEmployeeIdParams,
    headers: ProvidersModel.GetConceptEmployeeByConceptEmployeeIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetConceptEmployeeByConceptEmployeeIdResponse400,
      401: ProvidersModel.GetConceptEmployeeByConceptEmployeeIdResponse401,
      403: ProvidersModel.GetConceptEmployeeByConceptEmployeeIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Concept employee'],
      summary: 'Details of a concept employee',
      description:
        '__Activity name :__ GetConceptEmployeeByConceptEmployeeId\n\n\n Get the details of a concept employee\n',
      operationId: 'GetConceptEmployeeByConceptEmployeeId',
    },
  })
  .put('/providers/employers/conceptemployees/:conceptEmployeeId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PutConceptEmployeeByConceptEmployeeIdParams,
    headers: ProvidersModel.PutConceptEmployeeByConceptEmployeeIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.PutConceptEmployeeByConceptEmployeeIdResponse400,
      401: ProvidersModel.PutConceptEmployeeByConceptEmployeeIdResponse401,
      403: ProvidersModel.PutConceptEmployeeByConceptEmployeeIdResponse403,
      404: t.Void(),
      409: ProvidersModel.PutConceptEmployeeByConceptEmployeeIdResponse409,
      500: t.Void(),
    },
    detail: {
      tags: ['Concept employee'],
      summary: 'Edit the details of a concept employee',
      description:
        '__Activity name :__ PutConceptEmployeeByConceptEmployeeId\n\nEdit the details of a concept employee\n\n* Possible options (metadata) for generic fields of the type "metadata" can be acquired (GET) by adding `/metadata` to the URL.\n* Possible options dependent on a specific payrollAdministration can be acquired via `../providers/employers/conceptemployees/metadata/payrollAdministration/{payrollAdministrationId}`.\n* Possible options for payGrade can be acquired via `../providers/employers/conceptemployees/metadata/payrolladministration/{payrollAdministrationId}/payscale/{payScaleKey}`.\n\nA `payGrade` has time based values dictating the wage for a given period. These values can be acquired by performing another metadata request `../providers/employers/conceptemployees/metadata/payscale/{payScaleKey}/paygrade/{payGradeKey}`.\n\n\n__NonPayrollAdministrations__ For nonPayrollAdministrations the equivalent MetaData-endpoints are also available as described above. However NO specific defaults endpoint is available for the nonPayrollAdministration.\n',
      operationId: 'PutConceptEmployeeByConceptEmployeeId',
    },
  })
  .delete('/providers/employers/conceptemployees/:conceptEmployeeId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.DeleteConceptEmployeeByConceptEmployeeIdParams,
    headers: ProvidersModel.DeleteConceptEmployeeByConceptEmployeeIdHeaders,
    response: {
      200: ProvidersModel.DeleteConceptEmployeeByConceptEmployeeIdResponse200,
      400: ProvidersModel.DeleteConceptEmployeeByConceptEmployeeIdResponse400,
      401: ProvidersModel.DeleteConceptEmployeeByConceptEmployeeIdResponse401,
      403: ProvidersModel.DeleteConceptEmployeeByConceptEmployeeIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Concept employee'],
      summary: 'Delete a concept employee',
      description:
        '__Activity name :__ DeleteConceptEmployeeByConceptEmployeeId\n\nDelete a concept employee\n',
      operationId: 'DeleteConceptEmployeeByConceptEmployeeId',
    },
  })
  .post(
    '/providers/employers/conceptemployees/:conceptEmployeeId/assessment/initiate',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostInitiateAssessmentByConceptEmployeeIdParams,
      headers: ProvidersModel.PostInitiateAssessmentByConceptEmployeeIdHeaders,
      response: {
        202: t.Void(),
        400: ProvidersModel.PostInitiateAssessmentByConceptEmployeeIdResponse400,
        401: ProvidersModel.PostInitiateAssessmentByConceptEmployeeIdResponse401,
        403: ProvidersModel.PostInitiateAssessmentByConceptEmployeeIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Assessment'],
        summary: 'Initiate assessment',
        description:
          '__Activity name :__ PostInitiateAssessmentByConceptEmployeeId\n\n__Metadata:__ No metadata available. No defaults available.\n\n\nInitiate the proces to perform an assessment for a concept employee.\n',
        operationId: 'PostInitiateAssessmentByConceptEmployeeId',
      },
    },
  )
  .get(
    '/providers/employers/conceptemployees/:conceptEmployeeId/citizenservicenumber',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetCitizenServiceNumberByConceptEmployeeIdParams,
      headers: ProvidersModel.GetCitizenServiceNumberByConceptEmployeeIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetCitizenServiceNumberByConceptEmployeeIdResponse400,
        401: ProvidersModel.GetCitizenServiceNumberByConceptEmployeeIdResponse401,
        403: ProvidersModel.GetCitizenServiceNumberByConceptEmployeeIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Concept employee'],
        summary: 'Citizen service number of a concept employee',
        description:
          '__Activity name :__ GetCitizenServiceNumberByConceptEmployeeId\n\nGet the citizen service number (BSN) of a concept employee.  BSN is separately authorized in Loket and is therefore designed to have its own activities.  \n',
        operationId: 'GetCitizenServiceNumberByConceptEmployeeId',
      },
    },
  )
  .put(
    '/providers/employers/conceptemployees/:conceptEmployeeId/citizenservicenumber',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutCitizenServiceNumberByConceptEmployeeIdParams,
      headers: ProvidersModel.PutCitizenServiceNumberByConceptEmployeeIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutCitizenServiceNumberByConceptEmployeeIdResponse400,
        401: ProvidersModel.PutCitizenServiceNumberByConceptEmployeeIdResponse401,
        403: ProvidersModel.PutCitizenServiceNumberByConceptEmployeeIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutCitizenServiceNumberByConceptEmployeeIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Concept employee'],
        summary: 'Update the citizen service number of a concept employee',
        description:
          '__Activity name :__ PutCitizenServiceNumberByConceptEmployeeId\n\nUpdate the citizen service number (BSN) of a concept employee BSN is separately authorized in Loket and is therefore designed to have its own activities.\n',
        operationId: 'PutCitizenServiceNumberByConceptEmployeeId',
      },
    },
  )
  .patch(
    '/providers/employers/conceptemployees/:conceptEmployeeId/convertToEmployee',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PatchConvertToEmployeeByConceptEmployeeIdParams,
      headers: ProvidersModel.PatchConvertToEmployeeByConceptEmployeeIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PatchConvertToEmployeeByConceptEmployeeIdResponse400,
        401: ProvidersModel.PatchConvertToEmployeeByConceptEmployeeIdResponse401,
        403: ProvidersModel.PatchConvertToEmployeeByConceptEmployeeIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Concept employee'],
        summary: 'Convert a concept employee to an employee',
        description:
          '__Activity name :__ PatchConvertToEmployeeByConceptEmployeeId\n\nThis endpoint "converts" the conceptEmployee to an actual employee in Loket. This means creating a number of records including Employee, Employment, WorkingHours, Wage etc. If the promotion is succesful the concept employee record will be deleted.\n\nThe GUID of the conceptEmployee will be copied over to the GUID of the newly created Employee.\n\nBefore performing these steps, quite a number of validations are performed to ensure that the provided information can be used to create a functionally valid employee.\n\n\nIf the employeeNumber is empty then this will be set automatically for the employee. (i.e. highest available number +1)\n\n__Additional functionality :__\n* It is possible to call an alternative functionality closely related to this functionality. This additional functionality will perform the validation ONLY, and it will NOT convert the conceptEmployee to an actual employee even when all validation rules are successful. Other than not performing the actual step of converting the employee the endpoint will behave identically to the actual endpoint.\n* This functionality can be applied by setting the optional X-ValidateOnly header to true\n',
        operationId: 'PatchConvertToEmployeeByConceptEmployeeId',
      },
    },
  )
  .get(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documents',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetDocumentsByConceptEmployeeIdParams,
      query: ProvidersModel.GetDocumentsByConceptEmployeeIdQuery,
      headers: ProvidersModel.GetDocumentsByConceptEmployeeIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetDocumentsByConceptEmployeeIdResponse400,
        401: ProvidersModel.GetDocumentsByConceptEmployeeIdResponse401,
        403: ProvidersModel.GetDocumentsByConceptEmployeeIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Concept employee dossier'],
        summary: 'Get a list of concept employee dossier documents',
        description:
          "__Activity name :__ GetDocumentsByConceptEmployeeId\n\nGet a list of documents within the concept employee's dossier (werknemerdossier). Via Qwoater.\n",
        operationId: 'GetDocumentsByConceptEmployeeId',
      },
    },
  )
  .post(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documents',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostDocumentByConceptEmployeeIdParams,
      headers: ProvidersModel.PostDocumentByConceptEmployeeIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PostDocumentByConceptEmployeeIdResponse400,
        401: ProvidersModel.PostDocumentByConceptEmployeeIdResponse401,
        403: ProvidersModel.PostDocumentByConceptEmployeeIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Concept employee dossier'],
        summary: 'Upload a document to the concept employee dossier',
        description:
          "__Activity name :__ PostDocumentByConceptEmployeeId\n\n__Metadata:__ Possible options for fields of the type 'metadata' can be acquired(GET)by adding `/metadata` to the POST URL.\n\nUpload a document within the concept employee's dossier (werknemerdossier). Via Qwoater.\n",
        operationId: 'PostDocumentByConceptEmployeeId',
      },
    },
  )
  .get(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documents/:documentId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetDocumentByConceptEmployeeIdAndDocumentIdParams,
      headers: ProvidersModel.GetDocumentByConceptEmployeeIdAndDocumentIdHeaders,
      response: {
        200: t.Void(),
        400: t.Void(),
        401: ProvidersModel.GetDocumentByConceptEmployeeIdAndDocumentIdResponse401,
        403: ProvidersModel.GetDocumentByConceptEmployeeIdAndDocumentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Concept employee dossier'],
        summary: 'Download concept employee dossier document',
        description:
          '__Activity name :__ GetDocumentByConceptEmployeeIdAndDocumentId\n\nDownload the file of a given concept employee dossier entry. Via Qwoater.\n',
        operationId: 'GetDocumentByConceptEmployeeIdAndDocumentId',
      },
    },
  )
  .put(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documents/:documentId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutDocumentByConceptEmployeeIdAndDocumentIdParams,
      headers: ProvidersModel.PutDocumentByConceptEmployeeIdAndDocumentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutDocumentByConceptEmployeeIdAndDocumentIdResponse400,
        401: ProvidersModel.PutDocumentByConceptEmployeeIdAndDocumentIdResponse401,
        403: ProvidersModel.PutDocumentByConceptEmployeeIdAndDocumentIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutDocumentByConceptEmployeeIdAndDocumentIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Concept employee dossier'],
        summary: 'Edit the details of an concept employee dossier document',
        description:
          '__Activity name:__ PutDocumentByConceptEmployeeIdAndDocumentId\n\nEdit the details for a document in the concept employee dossier\n',
        operationId: 'PutDocumentByConceptEmployeeIdAndDocumentId',
      },
    },
  )
  .delete(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documents/:documentId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteDocumentByConceptEmployeeIdAndDocumentIdParams,
      headers: ProvidersModel.DeleteDocumentByConceptEmployeeIdAndDocumentIdHeaders,
      response: {
        200: ProvidersModel.DeleteDocumentByConceptEmployeeIdAndDocumentIdResponse200,
        400: ProvidersModel.DeleteDocumentByConceptEmployeeIdAndDocumentIdResponse400,
        401: ProvidersModel.DeleteDocumentByConceptEmployeeIdAndDocumentIdResponse401,
        403: ProvidersModel.DeleteDocumentByConceptEmployeeIdAndDocumentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Concept employee dossier'],
        summary: 'Delete a document in the concept employee dossier',
        description:
          '__Activity name:__ DeleteDocumentByConceptEmployeeIdAndDocumentId\n\nDelete a document in the concept employee dossier\n',
        operationId: 'DeleteDocumentByConceptEmployeeIdAndDocumentId',
      },
    },
  )
  .get(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documents/:documentId/audittrail',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetAuditTrailByConceptEmployeeIdAndDocumentIdParams,
      query: ProvidersModel.GetAuditTrailByConceptEmployeeIdAndDocumentIdQuery,
      headers: ProvidersModel.GetAuditTrailByConceptEmployeeIdAndDocumentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetAuditTrailByConceptEmployeeIdAndDocumentIdResponse400,
        401: ProvidersModel.GetAuditTrailByConceptEmployeeIdAndDocumentIdResponse401,
        403: ProvidersModel.GetAuditTrailByConceptEmployeeIdAndDocumentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Concept employee dossier'],
        summary: 'Get audittrail for the document in the concept employee dossier',
        description:
          '__Activity name :__ GetAuditTrailByConceptEmployeeIdAndDocumentId\n\nGet audittrail for the document in the concept employee dossier.\n',
        operationId: 'GetAuditTrailByConceptEmployeeIdAndDocumentId',
      },
    },
  )
  .get(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documents/:documentId/signature',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetSignatureByConceptEmployeeIdAndDocumentIdParams,
      headers: ProvidersModel.GetSignatureByConceptEmployeeIdAndDocumentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetSignatureByConceptEmployeeIdAndDocumentIdResponse400,
        401: ProvidersModel.GetSignatureByConceptEmployeeIdAndDocumentIdResponse401,
        403: ProvidersModel.GetSignatureByConceptEmployeeIdAndDocumentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Sign document'],
        summary: 'Signature details - Conceptemployee',
        description:
          '__Activity name :__ GetSignatureByConceptEmployeeIdAndDocumentId\n\n__Metadata:__ No metadata available.\n\nRetrieve the status of the signing.\n',
        operationId: 'GetSignatureByConceptEmployeeIdAndDocumentId',
      },
    },
  )
  .delete(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documents/:documentId/signature',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteSignatureByConceptEmployeeIdAndDocumentIdParams,
      headers: ProvidersModel.DeleteSignatureByConceptEmployeeIdAndDocumentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.DeleteSignatureByConceptEmployeeIdAndDocumentIdResponse400,
        401: ProvidersModel.DeleteSignatureByConceptEmployeeIdAndDocumentIdResponse401,
        403: ProvidersModel.DeleteSignatureByConceptEmployeeIdAndDocumentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Sign document'],
        summary: 'Delete signature - Conceptemployee',
        description:
          '__Activity name :__ DeleteSignatureByConceptEmployeeIdAndDocumentId\n\n__Metadata:__ No metadata available.\n\nDelete the proces to sign a document for an Conceptemployee.\n',
        operationId: 'DeleteSignatureByConceptEmployeeIdAndDocumentId',
      },
    },
  )
  .post(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documents/:documentId/signature/initiate',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostInitiateSignatureByConceptEmployeeIdAndDocumentIdParams,
      headers: ProvidersModel.PostInitiateSignatureByConceptEmployeeIdAndDocumentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PostInitiateSignatureByConceptEmployeeIdAndDocumentIdResponse400,
        401: ProvidersModel.PostInitiateSignatureByConceptEmployeeIdAndDocumentIdResponse401,
        403: ProvidersModel.PostInitiateSignatureByConceptEmployeeIdAndDocumentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Sign document'],
        summary: 'Initiate signature - Conceptemployee',
        description:
          '__Activity name :__ PostInitiateSignatureByConceptEmployeeIdAndDocumentId\n\n__Metadata:__ No metadata available. Defaults are available by adding /defaults to the path.\n\nInitiate the proces to sign a document for an employment by one or more signers.\n',
        operationId: 'PostInitiateSignatureByConceptEmployeeIdAndDocumentId',
      },
    },
  )
  .get(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documents/:documentId/signature/report',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetSignatureReportByConceptEmployeeIdAndDocumentIdParams,
      headers: ProvidersModel.GetSignatureReportByConceptEmployeeIdAndDocumentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetSignatureReportByConceptEmployeeIdAndDocumentIdResponse400,
        401: ProvidersModel.GetSignatureReportByConceptEmployeeIdAndDocumentIdResponse401,
        403: ProvidersModel.GetSignatureReportByConceptEmployeeIdAndDocumentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Sign document'],
        summary: 'Retrieve the report of the signing - Conceptemployee',
        description:
          '__Activity name :__ GetSignatureReportByConceptEmployeeIdAndDocumentId\n\n__Metadata:__ No metadata available.\n\nReport of the signature.\n',
        operationId: 'GetSignatureReportByConceptEmployeeIdAndDocumentId',
      },
    },
  )
  .post(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documenttemplates/:documentId/generatedocument',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostGenerateDocumentByConceptEmployeeIdAndDocumentIdParams,
      headers: ProvidersModel.PostGenerateDocumentByConceptEmployeeIdAndDocumentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PostGenerateDocumentByConceptEmployeeIdAndDocumentIdResponse400,
        401: ProvidersModel.PostGenerateDocumentByConceptEmployeeIdAndDocumentIdResponse401,
        403: ProvidersModel.PostGenerateDocumentByConceptEmployeeIdAndDocumentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Generate document'],
        summary: 'Generate a document for an concept employee',
        description:
          '__Activity name :__ PostGenerateDocumentByConceptEmployeeIdAndDocumentId\n\n__Metadata:__ Available templates can be acquired(GET) at Employer level(/v2/providers/employers/{conceptEmployeeId}/documenttemplates/generatedocument/metadata).\n\nGenerate a document for an concept employee and store it in the employment dossier.  Via Qwoater.\n',
        operationId: 'PostGenerateDocumentByConceptEmployeeIdAndDocumentId',
      },
    },
  )
  .post(
    '/providers/employers/conceptemployees/:conceptEmployeeId/documenttemplates/:documentId/generatedocument/preview',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostGenerateDocumentPreviewByConceptEmployeeIdAndDocumentIdParams,
      headers: ProvidersModel.PostGenerateDocumentPreviewByConceptEmployeeIdAndDocumentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PostGenerateDocumentPreviewByConceptEmployeeIdAndDocumentIdResponse400,
        401: ProvidersModel.PostGenerateDocumentPreviewByConceptEmployeeIdAndDocumentIdResponse401,
        403: ProvidersModel.PostGenerateDocumentPreviewByConceptEmployeeIdAndDocumentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Generate document'],
        summary: 'Generate a document for an concept employee - preview',
        description:
          '__Activity name :__ PostGenerateDocumentPreviewByConceptEmployeeIdAndDocumentId\n\n__Metadata:__ Available templates can be acquired(GET) at Employer level(/v2/providers/employers/{employerId}/documenttemplates/generatedocument/metadata).\n\nGenerate a document for an concept employee and receive a preview. Via Qwoater.\n',
        operationId: 'PostGenerateDocumentPreviewByConceptEmployeeIdAndDocumentId',
      },
    },
  )
  .get(
    '/providers/employers/conceptemployees/:conceptEmployeeId/dossier"',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetDocumentCountByConceptEmployeeIdParams,
      headers: ProvidersModel.GetDocumentCountByConceptEmployeeIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetDocumentCountByConceptEmployeeIdResponse400,
        401: ProvidersModel.GetDocumentCountByConceptEmployeeIdResponse401,
        403: ProvidersModel.GetDocumentCountByConceptEmployeeIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Concept employee dossier'],
        summary: 'Document count',
        description:
          '__Activity name :__ GetDocumentCountByConceptEmployeeId\n\nGet a count of the number of documents in the dossier. Via Qwoater.\n',
        operationId: 'GetDocumentCountByConceptEmployeeId',
      },
    },
  )
  .delete(
    '/providers/employers/conceptemployees/:conceptEmployeeId/dossier"',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteDossierByConceptEmployeeIdParams,
      headers: ProvidersModel.DeleteDossierByConceptEmployeeIdHeaders,
      response: {
        200: ProvidersModel.DeleteDossierByConceptEmployeeIdResponse200,
        400: ProvidersModel.DeleteDossierByConceptEmployeeIdResponse400,
        401: ProvidersModel.DeleteDossierByConceptEmployeeIdResponse401,
        403: ProvidersModel.DeleteDossierByConceptEmployeeIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Concept employee dossier'],
        summary: 'Delete the complete concept employee dossier',
        description:
          '__Activity name:__ DeleteDossierByConceptEmployeeId\n\nDelete a complete dossier, with all documents in it, for the concept employee\n',
        operationId: 'DeleteDossierByConceptEmployeeId',
      },
    },
  )
  .post(
    '/providers/employers/conceptemployees/:conceptEmployeeId/preboardingtrajectory',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostPreboardingTrajectoryByConceptEmployeeIdParams,
      headers: ProvidersModel.PostPreboardingTrajectoryByConceptEmployeeIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostPreboardingTrajectoryByConceptEmployeeIdResponse400,
        401: ProvidersModel.PostPreboardingTrajectoryByConceptEmployeeIdResponse401,
        403: ProvidersModel.PostPreboardingTrajectoryByConceptEmployeeIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Preboarding trajectory'],
        summary: 'Add a preboarding trajectory',
        description: '__Activity name :__ PostPreboardingTrajectoryByConceptEmployeeId\n',
        operationId: 'PostPreboardingTrajectoryByConceptEmployeeId',
      },
    },
  )
  .patch(
    '/providers/employers/conceptemployees/:conceptEmployeeId/preboardingtrajectory',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PatchPreboardingTrajectoryByConceptEmployeeIdParams,
      headers: ProvidersModel.PatchPreboardingTrajectoryByConceptEmployeeIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PatchPreboardingTrajectoryByConceptEmployeeIdResponse400,
        401: ProvidersModel.PatchPreboardingTrajectoryByConceptEmployeeIdResponse401,
        403: ProvidersModel.PatchPreboardingTrajectoryByConceptEmployeeIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Preboarding trajectory'],
        summary: 'Change status of a preboarding trajectory',
        description: '__Activity name :__ PatchPreboardingTrajectoryByConceptEmployeeId\n',
        operationId: 'PatchPreboardingTrajectoryByConceptEmployeeId',
      },
    },
  )
  .get(
    '/providers/employers/conceptemployees/:conceptEmployeeId/selfservice',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetConceptEmployeeSelfServiceByConceptEmployeeIdParams,
      query: ProvidersModel.GetConceptEmployeeSelfServiceByConceptEmployeeIdQuery,
      headers: ProvidersModel.GetConceptEmployeeSelfServiceByConceptEmployeeIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetConceptEmployeeSelfServiceByConceptEmployeeIdResponse400,
        401: ProvidersModel.GetConceptEmployeeSelfServiceByConceptEmployeeIdResponse401,
        403: ProvidersModel.GetConceptEmployeeSelfServiceByConceptEmployeeIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Concept employee self service'],
        summary: 'Details of a Concept employee self service portal status',
        description:
          '__Activity name :__ GetConceptEmployeeSelfServiceByConceptEmployeeId\n\nGet the details of a Concept employee with regards to ESS access\n',
        operationId: 'GetConceptEmployeeSelfServiceByConceptEmployeeId',
      },
    },
  )
  .get('/providers/employers/contractcodes/:contractCodeId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetContractCodeByContractCodeIdParams,
    query: ProvidersModel.GetContractCodeByContractCodeIdQuery,
    headers: ProvidersModel.GetContractCodeByContractCodeIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetContractCodeByContractCodeIdResponse400,
      401: ProvidersModel.GetContractCodeByContractCodeIdResponse401,
      403: ProvidersModel.GetContractCodeByContractCodeIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Contract code'],
      summary: 'Details of a contract code',
      description:
        '__Activity name :__ GetContractCodeByContractCodeId\n\n\nGet the details of a contract code\n',
      operationId: 'GetContractCodeByContractCodeId',
    },
  })
  .put('/providers/employers/contractcodes/:contractCodeId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PutContractCodeByContractCodeIdParams,
    headers: ProvidersModel.PutContractCodeByContractCodeIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.PutContractCodeByContractCodeIdResponse400,
      401: ProvidersModel.PutContractCodeByContractCodeIdResponse401,
      403: ProvidersModel.PutContractCodeByContractCodeIdResponse403,
      404: t.Void(),
      409: ProvidersModel.PutContractCodeByContractCodeIdResponse409,
      500: t.Void(),
    },
    detail: {
      tags: ['Contract code'],
      summary: 'Edit a contract code record',
      description: '__Activity name :__ PutContractCodeByContractCodeId\n',
      operationId: 'PutContractCodeByContractCodeId',
    },
  })
  .delete('/providers/employers/contractcodes/:contractCodeId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.DeleteContractCodeByContractCodeIdParams,
    headers: ProvidersModel.DeleteContractCodeByContractCodeIdHeaders,
    response: {
      200: ProvidersModel.DeleteContractCodeByContractCodeIdResponse200,
      400: ProvidersModel.DeleteContractCodeByContractCodeIdResponse400,
      401: ProvidersModel.DeleteContractCodeByContractCodeIdResponse401,
      403: ProvidersModel.DeleteContractCodeByContractCodeIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Contract code'],
      summary: 'Delete a contract code record',
      description:
        '__Activity name :__ DeleteContractCodeByContractCodeId\n\n\nDelete an existing contract code record\n',
      operationId: 'DeleteContractCodeByContractCodeId',
    },
  })
  .get('/providers/employers/customfields/:customFieldId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetCustomFieldByCustomFieldIdParams,
    query: ProvidersModel.GetCustomFieldByCustomFieldIdQuery,
    headers: ProvidersModel.GetCustomFieldByCustomFieldIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetCustomFieldByCustomFieldIdResponse400,
      401: ProvidersModel.GetCustomFieldByCustomFieldIdResponse401,
      403: ProvidersModel.GetCustomFieldByCustomFieldIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Custom field'],
      summary: 'Details of a custom field',
      description:
        '__Activity name :__ GetCustomFieldByCustomFieldId\n\nGet the details of a custom field\n',
      operationId: 'GetCustomFieldByCustomFieldId',
    },
  })
  .put('/providers/employers/customfields/:customFieldId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PutCustomFieldByCustomFieldIdParams,
    headers: ProvidersModel.PutCustomFieldByCustomFieldIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.PutCustomFieldByCustomFieldIdResponse400,
      401: ProvidersModel.PutCustomFieldByCustomFieldIdResponse401,
      403: ProvidersModel.PutCustomFieldByCustomFieldIdResponse403,
      404: t.Void(),
      409: ProvidersModel.PutCustomFieldByCustomFieldIdResponse409,
      500: t.Void(),
    },
    detail: {
      tags: ['Custom field'],
      summary: 'Edit a custom field record',
      description: '__Activity name :__ PutCustomFieldByCustomFieldId\n',
      operationId: 'PutCustomFieldByCustomFieldId',
    },
  })
  .delete('/providers/employers/customfields/:customFieldId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.DeleteCustomFieldByCustomFieldIdParams,
    headers: ProvidersModel.DeleteCustomFieldByCustomFieldIdHeaders,
    response: {
      200: ProvidersModel.DeleteCustomFieldByCustomFieldIdResponse200,
      400: ProvidersModel.DeleteCustomFieldByCustomFieldIdResponse400,
      401: ProvidersModel.DeleteCustomFieldByCustomFieldIdResponse401,
      403: ProvidersModel.DeleteCustomFieldByCustomFieldIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Custom field'],
      summary: 'Delete a custom field record',
      description:
        '__Activity name :__ DeleteCustomFieldByCustomFieldId\n\nDelete an existing custom field record\n',
      operationId: 'DeleteCustomFieldByCustomFieldId',
    },
  })
  .get('/providers/employers/customholidays/:customHolidayId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetCustomHolidayByCustomHolidayIdParams,
    query: ProvidersModel.GetCustomHolidayByCustomHolidayIdQuery,
    headers: ProvidersModel.GetCustomHolidayByCustomHolidayIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetCustomHolidayByCustomHolidayIdResponse400,
      401: ProvidersModel.GetCustomHolidayByCustomHolidayIdResponse401,
      403: ProvidersModel.GetCustomHolidayByCustomHolidayIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Custom holiday'],
      summary: 'Details of a custom holiday',
      description:
        '__Activity name :__ GetCustomHolidayByCustomHolidayId\n\nGet the details of a custom holiday\n',
      operationId: 'GetCustomHolidayByCustomHolidayId',
    },
  })
  .put('/providers/employers/customholidays/:customHolidayId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PutCustomHolidayByCustomHolidayIdParams,
    headers: ProvidersModel.PutCustomHolidayByCustomHolidayIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.PutCustomHolidayByCustomHolidayIdResponse400,
      401: ProvidersModel.PutCustomHolidayByCustomHolidayIdResponse401,
      403: ProvidersModel.PutCustomHolidayByCustomHolidayIdResponse403,
      404: t.Void(),
      409: ProvidersModel.PutCustomHolidayByCustomHolidayIdResponse409,
      500: t.Void(),
    },
    detail: {
      tags: ['Custom holiday'],
      summary: 'Edit a custom holiday record',
      description: '__Activity name :__ PutCustomHolidayByCustomHolidayId\n',
      operationId: 'PutCustomHolidayByCustomHolidayId',
    },
  })
  .delete('/providers/employers/customholidays/:customHolidayId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.DeleteCustomHolidayByCustomHolidayIdParams,
    headers: ProvidersModel.DeleteCustomHolidayByCustomHolidayIdHeaders,
    response: {
      200: ProvidersModel.DeleteCustomHolidayByCustomHolidayIdResponse200,
      400: ProvidersModel.DeleteCustomHolidayByCustomHolidayIdResponse400,
      401: ProvidersModel.DeleteCustomHolidayByCustomHolidayIdResponse401,
      403: ProvidersModel.DeleteCustomHolidayByCustomHolidayIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Custom holiday'],
      summary: 'Delete a custom holiday record',
      description:
        '__Activity name :__ DeleteCustomHolidayByCustomHolidayId\n\nDelete an existing custom holiday record\n',
      operationId: 'DeleteCustomHolidayByCustomHolidayId',
    },
  })
  .get('/providers/employers/departments/:departmentId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetDepartmentByDepartmentIdParams,
    headers: ProvidersModel.GetDepartmentByDepartmentIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetDepartmentByDepartmentIdResponse400,
      401: ProvidersModel.GetDepartmentByDepartmentIdResponse401,
      403: ProvidersModel.GetDepartmentByDepartmentIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Departments'],
      summary: 'Details of a department',
      description:
        '__Activity name:__ GetDepartmentByDepartmentId\n\nGet the details of department\n',
      operationId: 'GetDepartmentByDepartmentId',
    },
  })
  .put('/providers/employers/departments/:departmentId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PutDepartmentByDepartmentIdParams,
    headers: ProvidersModel.PutDepartmentByDepartmentIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.PutDepartmentByDepartmentIdResponse400,
      401: ProvidersModel.PutDepartmentByDepartmentIdResponse401,
      403: ProvidersModel.PutDepartmentByDepartmentIdResponse403,
      404: t.Void(),
      409: ProvidersModel.PutDepartmentByDepartmentIdResponse409,
      500: t.Void(),
    },
    detail: {
      tags: ['Departments'],
      summary: 'Edit the details of a department',
      description:
        "__Activity name:__ PutDepartmentByDepartmentId\n\nEdit the details for a department\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n",
      operationId: 'PutDepartmentByDepartmentId',
    },
  })
  .get(
    '/providers/employers/educationfurtherindications/:educationFurtherIndicationId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetEducationFurtherIndicationByEducationFurtherIndicationIdParams,
      query: ProvidersModel.GetEducationFurtherIndicationByEducationFurtherIndicationIdQuery,
      headers: ProvidersModel.GetEducationFurtherIndicationByEducationFurtherIndicationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetEducationFurtherIndicationByEducationFurtherIndicationIdResponse400,
        401: ProvidersModel.GetEducationFurtherIndicationByEducationFurtherIndicationIdResponse401,
        403: ProvidersModel.GetEducationFurtherIndicationByEducationFurtherIndicationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Education further indication'],
        summary: 'Details of an education further indication',
        description:
          '__Activity name :__ GetEducationFurtherIndicationByEducationFurtherIndicationId\n\nGet the details of an education further indication\n',
        operationId: 'GetEducationFurtherIndicationByEducationFurtherIndicationId',
      },
    },
  )
  .put(
    '/providers/employers/educationfurtherindications/:educationFurtherIndicationId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutEducationFurtherIndicationByEducationFurtherIndicationIdParams,
      headers: ProvidersModel.PutEducationFurtherIndicationByEducationFurtherIndicationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutEducationFurtherIndicationByEducationFurtherIndicationIdResponse400,
        401: ProvidersModel.PutEducationFurtherIndicationByEducationFurtherIndicationIdResponse401,
        403: ProvidersModel.PutEducationFurtherIndicationByEducationFurtherIndicationIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutEducationFurtherIndicationByEducationFurtherIndicationIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Education further indication'],
        summary: 'Edit an education further indication record',
        description:
          '__Activity name :__ PutEducationFurtherIndicationByEducationFurtherIndicationId\n',
        operationId: 'PutEducationFurtherIndicationByEducationFurtherIndicationId',
      },
    },
  )
  .delete(
    '/providers/employers/educationfurtherindications/:educationFurtherIndicationId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteEducationFurtherIndicationByEducationFurtherIndicationIdParams,
      headers: ProvidersModel.DeleteEducationFurtherIndicationByEducationFurtherIndicationIdHeaders,
      response: {
        200: ProvidersModel.DeleteEducationFurtherIndicationByEducationFurtherIndicationIdResponse200,
        400: ProvidersModel.DeleteEducationFurtherIndicationByEducationFurtherIndicationIdResponse400,
        401: ProvidersModel.DeleteEducationFurtherIndicationByEducationFurtherIndicationIdResponse401,
        403: ProvidersModel.DeleteEducationFurtherIndicationByEducationFurtherIndicationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Education further indication'],
        summary: 'Delete an education further indication record',
        description:
          '__Activity name :__ DeleteEducationFurtherIndicationByEducationFurtherIndicationId\n\nDelete an existing education further indication record\n',
        operationId: 'DeleteEducationFurtherIndicationByEducationFurtherIndicationId',
      },
    },
  )
  .get('/providers/employers/educationtypes/:educationTypeId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetEducationTypeByEducationTypeIdParams,
    query: ProvidersModel.GetEducationTypeByEducationTypeIdQuery,
    headers: ProvidersModel.GetEducationTypeByEducationTypeIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetEducationTypeByEducationTypeIdResponse400,
      401: ProvidersModel.GetEducationTypeByEducationTypeIdResponse401,
      403: ProvidersModel.GetEducationTypeByEducationTypeIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Education type'],
      summary: 'Details of an education type',
      description:
        '__Activity name :__ GetEducationTypeByEducationTypeId\n\nGet the details of an education type\n',
      operationId: 'GetEducationTypeByEducationTypeId',
    },
  })
  .put('/providers/employers/educationtypes/:educationTypeId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PutEducationTypeByEducationTypeIdParams,
    headers: ProvidersModel.PutEducationTypeByEducationTypeIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.PutEducationTypeByEducationTypeIdResponse400,
      401: ProvidersModel.PutEducationTypeByEducationTypeIdResponse401,
      403: ProvidersModel.PutEducationTypeByEducationTypeIdResponse403,
      404: t.Void(),
      409: ProvidersModel.PutEducationTypeByEducationTypeIdResponse409,
      500: t.Void(),
    },
    detail: {
      tags: ['Education type'],
      summary: 'Edit an education type record',
      description: '__Activity name :__ PutEducationTypeByEducationTypeId\n',
      operationId: 'PutEducationTypeByEducationTypeId',
    },
  })
  .delete('/providers/employers/educationtypes/:educationTypeId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.DeleteEducationTypeByEducationTypeIdParams,
    headers: ProvidersModel.DeleteEducationTypeByEducationTypeIdHeaders,
    response: {
      200: ProvidersModel.DeleteEducationTypeByEducationTypeIdResponse200,
      400: ProvidersModel.DeleteEducationTypeByEducationTypeIdResponse400,
      401: ProvidersModel.DeleteEducationTypeByEducationTypeIdResponse401,
      403: ProvidersModel.DeleteEducationTypeByEducationTypeIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Education type'],
      summary: 'Delete an education type record',
      description:
        '__Activity name :__ DeleteEducationTypeByEducationTypeId\n\nDelete an existing education type record\n',
      operationId: 'DeleteEducationTypeByEducationTypeId',
    },
  })
  .delete('/providers/employers/emailidentities/:emailIdentityId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.deleteProvidersEmployersEmailidentitiesByEmailIdentityIdParams,
    headers: ProvidersModel.deleteProvidersEmployersEmailidentitiesByEmailIdentityIdHeaders,
    response: {
      200: ProvidersModel.deleteProvidersEmployersEmailidentitiesByEmailIdentityIdResponse200,
      400: ProvidersModel.deleteProvidersEmployersEmailidentitiesByEmailIdentityIdResponse400,
      401: ProvidersModel.deleteProvidersEmployersEmailidentitiesByEmailIdentityIdResponse401,
      403: ProvidersModel.deleteProvidersEmployersEmailidentitiesByEmailIdentityIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Email Identities'],
      summary: 'Delete an EmailIdentity for an employer',
      description:
        "__Activity name:__ DeleteEmailIdentityByEmailIdentityId\n    \n\nDelete an EmailIdentity for an employer. An EmailIdentity can only be deleted when it's not used in an emailTemplate.\n",
      operationId: 'deleteProvidersEmployersEmailidentitiesByEmailIdentityId',
    },
  })
  .post(
    '/providers/employers/emailidentities/:emailIdentityId/sendtestemail',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostSendEmployerTestemailByEmailIdentityIdParams,
      headers: ProvidersModel.PostSendEmployerTestemailByEmailIdentityIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostSendEmployerTestemailByEmailIdentityIdResponse400,
        401: ProvidersModel.PostSendEmployerTestemailByEmailIdentityIdResponse401,
        403: ProvidersModel.PostSendEmployerTestemailByEmailIdentityIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Email Identities'],
        summary: 'Employer emailIdentity test email',
        description:
          '__Activity name:__ PostSendEmployerTestemailByEmailIdentityId\n    \n\nSend an email to test the email identity configuration. \n',
        operationId: 'PostSendEmployerTestemailByEmailIdentityId',
      },
    },
  )
  .get(
    '/providers/employers/employees/absences/absencecontactHistory/:absencecontactHistoryId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetAbsenceContactHistoryByAbsenceContactHistoryIdParams,
      headers: ProvidersModel.GetAbsenceContactHistoryByAbsenceContactHistoryIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetAbsenceContactHistoryByAbsenceContactHistoryIdResponse400,
        401: ProvidersModel.GetAbsenceContactHistoryByAbsenceContactHistoryIdResponse401,
        403: ProvidersModel.GetAbsenceContactHistoryByAbsenceContactHistoryIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Contact history'],
        summary: 'Details of a contact history',
        description:
          '__Activity name :__ GetAbsenceContactHistoryByAbsenceContactHistoryId\n\nGet the details of a contact \n',
        operationId: 'GetAbsenceContactHistoryByAbsenceContactHistoryId',
      },
    },
  )
  .put(
    '/providers/employers/employees/absences/absencecontactHistory/:absencecontactHistoryId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutAbsenceContactHistoryByAbsenceContactHistoryIdParams,
      headers: ProvidersModel.PutAbsenceContactHistoryByAbsenceContactHistoryIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutAbsenceContactHistoryByAbsenceContactHistoryIdResponse400,
        401: ProvidersModel.PutAbsenceContactHistoryByAbsenceContactHistoryIdResponse401,
        403: ProvidersModel.PutAbsenceContactHistoryByAbsenceContactHistoryIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutAbsenceContactHistoryByAbsenceContactHistoryIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Contact history'],
        summary: 'Edit the details of a contact history',
        description:
          "__Activity name :__ PutAbsenceContactHistoryByAbsenceContactHistoryId\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL.\n\nEdit the details of a contact history\n",
        operationId: 'PutAbsenceContactHistoryByAbsenceContactHistoryId',
      },
    },
  )
  .delete(
    '/providers/employers/employees/absences/absencecontactHistory/:absencecontactHistoryId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteAbsenceContactHistoryByAbsenceContactHistoryIdParams,
      headers: ProvidersModel.DeleteAbsenceContactHistoryByAbsenceContactHistoryIdHeaders,
      response: {
        200: ProvidersModel.DeleteAbsenceContactHistoryByAbsenceContactHistoryIdResponse200,
        400: ProvidersModel.DeleteAbsenceContactHistoryByAbsenceContactHistoryIdResponse400,
        401: ProvidersModel.DeleteAbsenceContactHistoryByAbsenceContactHistoryIdResponse401,
        403: ProvidersModel.DeleteAbsenceContactHistoryByAbsenceContactHistoryIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Contact history'],
        summary: 'Delete a specific record',
        description:
          '__Activity name :__ DeleteAbsenceContactHistoryByAbsenceContactHistoryId\n\nDelete an existing record from the contact history\n',
        operationId: 'DeleteAbsenceContactHistoryByAbsenceContactHistoryId',
      },
    },
  )
  .get(
    '/providers/employers/employees/absences/absenceprogress/:absenceProgressId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetAbsenceProgressByAbsenceProgressIdParams,
      headers: ProvidersModel.GetAbsenceProgressByAbsenceProgressIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetAbsenceProgressByAbsenceProgressIdResponse400,
        401: ProvidersModel.GetAbsenceProgressByAbsenceProgressIdResponse401,
        403: ProvidersModel.GetAbsenceProgressByAbsenceProgressIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Absence Progress'],
        summary: 'Details of an Absence Progress',
        description:
          '__Activity name :__ GetAbsenceProgressByAbsenceProgressId\n\nGet the details of an Absence Progress        \n',
        operationId: 'GetAbsenceProgressByAbsenceProgressId',
      },
    },
  )
  .put(
    '/providers/employers/employees/absences/absenceprogress/:absenceProgressId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutAbsenceProgressByAbsenceProgressParams,
      headers: ProvidersModel.PutAbsenceProgressByAbsenceProgressHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutAbsenceProgressByAbsenceProgressResponse400,
        401: ProvidersModel.PutAbsenceProgressByAbsenceProgressResponse401,
        403: ProvidersModel.PutAbsenceProgressByAbsenceProgressResponse403,
        404: t.Void(),
        409: ProvidersModel.PutAbsenceProgressByAbsenceProgressResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Absence Progress'],
        summary: 'Edit the details of an absence progress',
        description:
          "__Activity name :__ PutAbsenceProgressByAbsenceProgressId\n\n__Metadata :__  Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL.\n\nEdit the details of an absence progress\n",
        operationId: 'PutAbsenceProgressByAbsenceProgress',
      },
    },
  )
  .delete(
    '/providers/employers/employees/absences/absenceprogress/:absenceProgressId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteAbsenceProgressByAbsenceProgressIdParams,
      headers: ProvidersModel.DeleteAbsenceProgressByAbsenceProgressIdHeaders,
      response: {
        200: ProvidersModel.DeleteAbsenceProgressByAbsenceProgressIdResponse200,
        400: ProvidersModel.DeleteAbsenceProgressByAbsenceProgressIdResponse400,
        401: ProvidersModel.DeleteAbsenceProgressByAbsenceProgressIdResponse401,
        403: ProvidersModel.DeleteAbsenceProgressByAbsenceProgressIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Absence Progress'],
        summary: 'Delete a specific Absence Progress record',
        description:
          '__Activity name :__ DeleteAbsenceProgressByAbsenceProgressId\n\nDelete an existing Absence Progress (for an employee). There always has to remain one record of absence progress for an absence. This last record is removed when the absence is deleted.\n',
        operationId: 'DeleteAbsenceProgressByAbsenceProgressId',
      },
    },
  )
  .get('/providers/employers/employees/absences/:absenceId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetAbsenceByAbsenceIdParams,
    headers: ProvidersModel.GetAbsenceByAbsenceIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetAbsenceByAbsenceIdResponse400,
      401: ProvidersModel.GetAbsenceByAbsenceIdResponse401,
      403: ProvidersModel.GetAbsenceByAbsenceIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Absence'],
      summary: 'Details of an Absence',
      description:
        '__Activity name :__ GetAbsenceByAbsenceId\n\nGet the details of an Absence        \n',
      operationId: 'GetAbsenceByAbsenceId',
    },
  })
  .put('/providers/employers/employees/absences/:absenceId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PutAbsenceByAbsenceParams,
    headers: ProvidersModel.PutAbsenceByAbsenceHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.PutAbsenceByAbsenceResponse400,
      401: ProvidersModel.PutAbsenceByAbsenceResponse401,
      403: ProvidersModel.PutAbsenceByAbsenceResponse403,
      404: t.Void(),
      409: ProvidersModel.PutAbsenceByAbsenceResponse409,
      500: t.Void(),
    },
    detail: {
      tags: ['Absence'],
      summary: 'Edit the details of a Absence',
      description:
        "__Activity name :__ PutAbsenceByAbsenceId\n\n__Metadata :__  Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL.\n\nEdit the details of am Absence\n",
      operationId: 'PutAbsenceByAbsence',
    },
  })
  .delete('/providers/employers/employees/absences/:absenceId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.DeleteAbsenceByAbsenceIdParams,
    headers: ProvidersModel.DeleteAbsenceByAbsenceIdHeaders,
    response: {
      200: ProvidersModel.DeleteAbsenceByAbsenceIdResponse200,
      400: ProvidersModel.DeleteAbsenceByAbsenceIdResponse400,
      401: ProvidersModel.DeleteAbsenceByAbsenceIdResponse401,
      403: ProvidersModel.DeleteAbsenceByAbsenceIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Absence'],
      summary: 'Delete a specific absence record',
      description:
        '__Activity name :__ DeleteAbsenceByAbsenceId\n\nDelete an existing absence (for an employee). If succesfull, this function also deletes the underlying absence progress records\n',
      operationId: 'DeleteAbsenceByAbsenceId',
    },
  })
  .get(
    '/providers/employers/employees/absences/:absenceId/absencecontactHistory',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetAbsenceContactsHistoryByAbsenceIdParams,
      query: ProvidersModel.GetAbsenceContactsHistoryByAbsenceIdQuery,
      headers: ProvidersModel.GetAbsenceContactsHistoryByAbsenceIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetAbsenceContactsHistoryByAbsenceIdResponse400,
        401: ProvidersModel.GetAbsenceContactsHistoryByAbsenceIdResponse401,
        403: ProvidersModel.GetAbsenceContactsHistoryByAbsenceIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Contact history'],
        summary: 'Contact history for an absence',
        description:
          '__Activity name :__ GetAbsenceContactHistoryByAbsenceId\n\nGet the contacts history for a specific absence (verzuimmelding).\n',
        operationId: 'GetAbsenceContactsHistoryByAbsenceId',
      },
    },
  )
  .post(
    '/providers/employers/employees/absences/:absenceId/absencecontactHistory',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostAbsenceContactHistoryByAbsenceIdParams,
      headers: ProvidersModel.PostAbsenceContactHistoryByAbsenceIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostAbsenceContactHistoryByAbsenceIdResponse400,
        401: ProvidersModel.PostAbsenceContactHistoryByAbsenceIdResponse401,
        403: ProvidersModel.PostAbsenceContactHistoryByAbsenceIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Contact history'],
        summary: 'Create a contact history for an Absence',
        description:
          "__Activity name :__ PostAbsenceContactHistoryByAbsenceId\n\n__Metadata :__  Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL. \n",
        operationId: 'PostAbsenceContactHistoryByAbsenceId',
      },
    },
  )
  .get(
    '/providers/employers/employees/absences/:absenceId/absenceprogress',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetAbsenceProgressByAbsenceIdParams,
      query: ProvidersModel.GetAbsenceProgressByAbsenceIdQuery,
      headers: ProvidersModel.GetAbsenceProgressByAbsenceIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetAbsenceProgressByAbsenceIdResponse400,
        401: ProvidersModel.GetAbsenceProgressByAbsenceIdResponse401,
        403: ProvidersModel.GetAbsenceProgressByAbsenceIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Absence Progress'],
        summary: 'List of absence progress for an absence',
        description:
          '__Activity name :__ GetAbsenceProgressByAbsenceId\n\nGet a list of absence progress (verzuimverloop) for a specific absence (verzuimmelding).\n',
        operationId: 'GetAbsenceProgressByAbsenceId',
      },
    },
  )
  .post(
    '/providers/employers/employees/absences/:absenceId/absenceprogress',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostAbsenceProgressByAbsenceIdParams,
      headers: ProvidersModel.PostAbsenceProgressByAbsenceIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostAbsenceProgressByAbsenceIdResponse400,
        401: ProvidersModel.PostAbsenceProgressByAbsenceIdResponse401,
        403: ProvidersModel.PostAbsenceProgressByAbsenceIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Absence Progress'],
        summary: 'Create an Absence Progress for an Absence',
        description:
          "__Activity name :__ PostAbsenceProgressByAbsenceId\n\n__Metadata :__  Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL. \n\nAdd an Absence Progress (=Ziekteverloop) for an employee. As is common with closed chain entities, the endDate of the previous record will be filled depending on the startDate of the new one.\n\nPractically this means that a full recovery notification has been performed. \n",
        operationId: 'PostAbsenceProgressByAbsenceId',
      },
    },
  )
  .patch(
    '/providers/employers/employees/absences/:absenceId/closeabsence',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PatchCloseAbsenceByAbsenceIdParams,
      headers: ProvidersModel.PatchCloseAbsenceByAbsenceIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PatchCloseAbsenceByAbsenceIdResponse400,
        401: ProvidersModel.PatchCloseAbsenceByAbsenceIdResponse401,
        403: ProvidersModel.PatchCloseAbsenceByAbsenceIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Absence'],
        summary: 'Close an absence',
        description:
          '__Activity name :__ PatchCloseAbsenceByAbsenceId\n\nA succesfull call to this endpoint will close the absence and the underlying absence progress (with an empty endDate). \n',
        operationId: 'PatchCloseAbsenceByAbsenceId',
      },
    },
  )
  .patch(
    '/providers/employers/employees/absences/:absenceId/reopenabsence',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PatchReopenAbsenceByAbsenceIdParams,
      headers: ProvidersModel.PatchReopenAbsenceByAbsenceIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PatchReopenAbsenceByAbsenceIdResponse400,
        401: ProvidersModel.PatchReopenAbsenceByAbsenceIdResponse401,
        403: ProvidersModel.PatchReopenAbsenceByAbsenceIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Absence'],
        summary: 'Reopen an absence',
        description:
          '__Activity name :__ PatchReopenAbsenceByAbsenceId\n\nWhen performing a succesfull call to this endpoint, then the absence and the underlying absence progress will we reopend.\nBoth `endOfAbsenceDate` and `endOfAbsenceReason` will be set to null\n',
        operationId: 'PatchReopenAbsenceByAbsenceId',
      },
    },
  )
  .get('/providers/employers/employees/children/:childId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetChildByChildIdParams,
    headers: ProvidersModel.GetChildByChildIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetChildByChildIdResponse400,
      401: ProvidersModel.GetChildByChildIdResponse401,
      403: ProvidersModel.GetChildByChildIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Child'],
      summary: 'Details of a child',
      description: '__Activity name :__ GetChildByChildId\n\nGet the details of a child        \n',
      operationId: 'GetChildByChildId',
    },
  })
  .put('/providers/employers/employees/children/:childId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PutChildByChildIdParams,
    headers: ProvidersModel.PutChildByChildIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.PutChildByChildIdResponse400,
      401: ProvidersModel.PutChildByChildIdResponse401,
      403: ProvidersModel.PutChildByChildIdResponse403,
      404: t.Void(),
      409: ProvidersModel.PutChildByChildIdResponse409,
      500: t.Void(),
    },
    detail: {
      tags: ['Child'],
      summary: 'Edit the details of a child',
      description:
        "__Activity name :__ PutChildByChildId\n\n__Metadata :__  Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL.\n\nEdit the details of a child\n",
      operationId: 'PutChildByChildId',
    },
  })
  .delete('/providers/employers/employees/children/:childId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.DeleteChildByChildIdParams,
    headers: ProvidersModel.DeleteChildByChildIdHeaders,
    response: {
      200: ProvidersModel.DeleteChildByChildIdResponse200,
      400: ProvidersModel.DeleteChildByChildIdResponse400,
      401: ProvidersModel.DeleteChildByChildIdResponse401,
      403: ProvidersModel.DeleteChildByChildIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Child'],
      summary: 'Delete a specific child record',
      description:
        '__Activity name :__ DeleteChildByChildId\n\nDelete an existing child (for an employee)\n',
      operationId: 'DeleteChildByChildId',
    },
  })
  .get('/providers/employers/employees/contacts/:contactId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetContactByContactIdParams,
    headers: ProvidersModel.GetContactByContactIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetContactByContactIdResponse400,
      401: ProvidersModel.GetContactByContactIdResponse401,
      403: ProvidersModel.GetContactByContactIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Contact'],
      summary: 'Details of a single contact',
      description:
        '__Activity name :__ GetContactByContactId  \n\nGet the details of a single contact\n',
      operationId: 'GetContactByContactId',
    },
  })
  .put('/providers/employers/employees/contacts/:contactId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PutContactByContactIdParams,
    headers: ProvidersModel.PutContactByContactIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.PutContactByContactIdResponse400,
      401: ProvidersModel.PutContactByContactIdResponse401,
      403: ProvidersModel.PutContactByContactIdResponse403,
      404: t.Void(),
      409: ProvidersModel.PutContactByContactIdResponse409,
      500: t.Void(),
    },
    detail: {
      tags: ['Contact'],
      summary: 'Edit a contact',
      description:
        "__Activity name :__ PutContactByContactId  \n\n__Metadata :__  Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL.\n\nEdit the details of a contact\n",
      operationId: 'PutContactByContactId',
    },
  })
  .delete('/providers/employers/employees/contacts/:contactId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.DeleteContactByContactIdParams,
    headers: ProvidersModel.DeleteContactByContactIdHeaders,
    response: {
      200: ProvidersModel.DeleteContactByContactIdResponse200,
      400: ProvidersModel.DeleteContactByContactIdResponse400,
      401: ProvidersModel.DeleteContactByContactIdResponse401,
      403: ProvidersModel.DeleteContactByContactIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Contact'],
      summary: 'Delete a specific contact',
      description:
        '__Activity name :__ DeleteContactByContactId\n\nDelete an existing Contact (for an employee)\n',
      operationId: 'DeleteContactByContactId',
    },
  })
  .get(
    '/providers/employers/employees/customfields/:employeeCustomFieldId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetEmployeeCustomFieldByEmployeeCustomFieldIdParams,
      query: ProvidersModel.GetEmployeeCustomFieldByEmployeeCustomFieldIdQuery,
      headers: ProvidersModel.GetEmployeeCustomFieldByEmployeeCustomFieldIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetEmployeeCustomFieldByEmployeeCustomFieldIdResponse400,
        401: ProvidersModel.GetEmployeeCustomFieldByEmployeeCustomFieldIdResponse401,
        403: ProvidersModel.GetEmployeeCustomFieldByEmployeeCustomFieldIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Employee custom field'],
        summary: 'Details of an employee custom field',
        description:
          '__Activity name :__ GetEmployeeCustomFieldByEmployeeCustomFieldId\n\nGet the details of a custom field\n',
        operationId: 'GetEmployeeCustomFieldByEmployeeCustomFieldId',
      },
    },
  )
  .put(
    '/providers/employers/employees/customfields/:employeeCustomFieldId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutEmployeeCustomFieldByEmployeeCustomFieldIdParams,
      headers: ProvidersModel.PutEmployeeCustomFieldByEmployeeCustomFieldIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutEmployeeCustomFieldByEmployeeCustomFieldIdResponse400,
        401: ProvidersModel.PutEmployeeCustomFieldByEmployeeCustomFieldIdResponse401,
        403: ProvidersModel.PutEmployeeCustomFieldByEmployeeCustomFieldIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutEmployeeCustomFieldByEmployeeCustomFieldIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Employee custom field'],
        summary: 'Edit an employee custom field record',
        description:
          '__Activity name :__ PutEmployeeCustomFieldByEmployeeCustomFieldId\n\n__Metadata :__ No metadata available for this endpoint\n',
        operationId: 'PutEmployeeCustomFieldByEmployeeCustomFieldId',
      },
    },
  )
  .delete(
    '/providers/employers/employees/customfields/:employeeCustomFieldId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteEmployeeCustomFieldByEmployeeCustomFieldIdParams,
      headers: ProvidersModel.DeleteEmployeeCustomFieldByEmployeeCustomFieldIdHeaders,
      response: {
        200: ProvidersModel.DeleteEmployeeCustomFieldByEmployeeCustomFieldIdResponse200,
        400: ProvidersModel.DeleteEmployeeCustomFieldByEmployeeCustomFieldIdResponse400,
        401: ProvidersModel.DeleteEmployeeCustomFieldByEmployeeCustomFieldIdResponse401,
        403: ProvidersModel.DeleteEmployeeCustomFieldByEmployeeCustomFieldIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Employee custom field'],
        summary: 'Delete an employee custom field record',
        description:
          '__Activity name :__ DeleteEmployeeCustomFieldByEmployeeCustomFieldId\n\nDelete an existing custom field record\n',
        operationId: 'DeleteEmployeeCustomFieldByEmployeeCustomFieldId',
      },
    },
  )
  .get(
    '/providers/employers/employees/educations/:employeeEducationId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetEducationByEducationIdParams,
      headers: ProvidersModel.GetEducationByEducationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetEducationByEducationIdResponse400,
        401: ProvidersModel.GetEducationByEducationIdResponse401,
        403: ProvidersModel.GetEducationByEducationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Education'],
        summary: 'Details of a single education',
        description:
          '__Activity name :__ GetEducationByEducationId  \n\nGet the details of a single education\n',
        operationId: 'GetEducationByEducationId',
      },
    },
  )
  .put(
    '/providers/employers/employees/educations/:employeeEducationId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutEducationByEducationIdParams,
      headers: ProvidersModel.PutEducationByEducationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutEducationByEducationIdResponse400,
        401: ProvidersModel.PutEducationByEducationIdResponse401,
        403: ProvidersModel.PutEducationByEducationIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutEducationByEducationIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Education'],
        summary: 'Edit a Education',
        description:
          "__Activity name :__ PutEducationByEducationId  \n\n__Metadata :__  Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL.\n\nEdit the details of a education\n",
        operationId: 'PutEducationByEducationId',
      },
    },
  )
  .delete(
    '/providers/employers/employees/educations/:employeeEducationId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteEducationByEducationIdParams,
      headers: ProvidersModel.DeleteEducationByEducationIdHeaders,
      response: {
        200: ProvidersModel.DeleteEducationByEducationIdResponse200,
        400: ProvidersModel.DeleteEducationByEducationIdResponse400,
        401: ProvidersModel.DeleteEducationByEducationIdResponse401,
        403: ProvidersModel.DeleteEducationByEducationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Education'],
        summary: 'Delete a specific education',
        description:
          '__Activity name :__ DeleteEducationByEducationId\n\nDelete an existing Education (for an employee)\n',
        operationId: 'DeleteEducationByEducationId',
      },
    },
  )
  .patch('/providers/employers/employees/employments/WageProposals', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ProvidersModel.PatchWageProposalsByWageProposalIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.PatchWageProposalsByWageProposalIdResponse400,
      401: ProvidersModel.PatchWageProposalsByWageProposalIdResponse401,
      403: ProvidersModel.PatchWageProposalsByWageProposalIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Wage proposal'],
      summary: 'Accept or reject wage proposals',
      description:
        '__Activity name :__ PatchWageProposalsByWageProposalId\n\nAccept or reject wage proposals\n',
      operationId: 'PatchWageProposalsByWageProposalId',
    },
  })
  .get(
    '/providers/employers/employees/employments/abpfunds/:abpFundId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetAbpFundByAbpFundIdParams,
      query: ProvidersModel.GetAbpFundByAbpFundIdQuery,
      headers: ProvidersModel.GetAbpFundByAbpFundIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetAbpFundByAbpFundIdResponse400,
        401: ProvidersModel.GetAbpFundByAbpFundIdResponse401,
        403: ProvidersModel.GetAbpFundByAbpFundIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Abp funds'],
        summary: 'Details of an abp fund',
        description:
          '__Activity name :__ GetAbpFundByAbpFundId\n\nGet the details of an abp fund\n',
        operationId: 'GetAbpFundByAbpFundId',
      },
    },
  )
  .put(
    '/providers/employers/employees/employments/abpfunds/:abpFundId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutAbpFundByAbpFundIdParams,
      headers: ProvidersModel.PutAbpFundByAbpFundIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutAbpFundByAbpFundIdResponse400,
        401: ProvidersModel.PutAbpFundByAbpFundIdResponse401,
        403: ProvidersModel.PutAbpFundByAbpFundIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutAbpFundByAbpFundIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Abp funds'],
        summary: 'Edit a abp fund record',
        description:
          '__Activity name :__ PutAbpFundByAbpFundId\n\n__Metadata :__ Possible options for fields of the type "metadata" can be acquired (GET) by adding `/metadata` to the PUT URL.\n',
        operationId: 'PutAbpFundByAbpFundId',
      },
    },
  )
  .delete(
    '/providers/employers/employees/employments/abpfunds/:abpFundId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteAbpFundByAbpFundIdParams,
      headers: ProvidersModel.DeleteAbpFundByAbpFundIdHeaders,
      response: {
        200: ProvidersModel.DeleteAbpFundByAbpFundIdResponse200,
        400: ProvidersModel.DeleteAbpFundByAbpFundIdResponse400,
        401: ProvidersModel.DeleteAbpFundByAbpFundIdResponse401,
        403: ProvidersModel.DeleteAbpFundByAbpFundIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Abp funds'],
        summary: 'Delete a specific abp fund record',
        description:
          '__Activity name :__ DeleteAbpFundByAbpFundId\n\nDelete an existing abp fund record.\n',
        operationId: 'DeleteAbpFundByAbpFundId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/attachmentsofearnings/:attachmentOfEarningsId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetAttachmentOfEarningsByAttachmentOfEarningsIdParams,
      headers: ProvidersModel.GetAttachmentOfEarningsByAttachmentOfEarningsIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetAttachmentOfEarningsByAttachmentOfEarningsIdResponse400,
        401: ProvidersModel.GetAttachmentOfEarningsByAttachmentOfEarningsIdResponse401,
        403: ProvidersModel.GetAttachmentOfEarningsByAttachmentOfEarningsIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Attachment of earnings'],
        summary: 'Get the details of an attachment of earnings record',
        description:
          '__Activity name :__ GetAttachmentOfEarningsByAttachmentOfEarningsId\n\nGet the details of an attachment of earnings record\n',
        operationId: 'GetAttachmentOfEarningsByAttachmentOfEarningsId',
      },
    },
  )
  .put(
    '/providers/employers/employees/employments/attachmentsofearnings/:attachmentOfEarningsId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutAttachmentOfEarningsByAttachmentOfEarningsIdParams,
      headers: ProvidersModel.PutAttachmentOfEarningsByAttachmentOfEarningsIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutAttachmentOfEarningsByAttachmentOfEarningsIdResponse400,
        401: ProvidersModel.PutAttachmentOfEarningsByAttachmentOfEarningsIdResponse401,
        403: ProvidersModel.PutAttachmentOfEarningsByAttachmentOfEarningsIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutAttachmentOfEarningsByAttachmentOfEarningsIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Attachment of earnings'],
        summary: 'Edit the details of an attachment of earnings record',
        description:
          "__Activity name :__ PutAttachmentOfEarningsByAttachmentOfEarningsId\n\nUpdate the details of a single attachment of earnings record\n\n__Metadata :__ Possible values for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the URL\n",
        operationId: 'PutAttachmentOfEarningsByAttachmentOfEarningsId',
      },
    },
  )
  .delete(
    '/providers/employers/employees/employments/attachmentsofearnings/:attachmentOfEarningsId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteAttachmentOfEarningsByAttachmentOfEarningsIdParams,
      headers: ProvidersModel.DeleteAttachmentOfEarningsByAttachmentOfEarningsIdHeaders,
      response: {
        200: ProvidersModel.DeleteAttachmentOfEarningsByAttachmentOfEarningsIdResponse200,
        400: ProvidersModel.DeleteAttachmentOfEarningsByAttachmentOfEarningsIdResponse400,
        401: ProvidersModel.DeleteAttachmentOfEarningsByAttachmentOfEarningsIdResponse401,
        403: ProvidersModel.DeleteAttachmentOfEarningsByAttachmentOfEarningsIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Attachment of earnings'],
        summary: 'Delete an attachment of earnings record',
        description:
          '__Activity name :__ DeleteAttachmentOfEarningsByAttachmentOfEarningsId\n\nDelete an existing attachment of earnings record\n',
        operationId: 'DeleteAttachmentOfEarningsByAttachmentOfEarningsId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/basesforcalculation/:baseforcalculationId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetBaseForCalculationByBaseForCalculationIdParams,
      query: ProvidersModel.GetBaseForCalculationByBaseForCalculationIdQuery,
      headers: ProvidersModel.GetBaseForCalculationByBaseForCalculationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetBaseForCalculationByBaseForCalculationIdResponse400,
        401: ProvidersModel.GetBaseForCalculationByBaseForCalculationIdResponse401,
        403: ProvidersModel.GetBaseForCalculationByBaseForCalculationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Base for calculation'],
        summary: 'Details of an base for employment fund calculations',
        description:
          '__Activity name :__ GetBaseForCalculationByBaseForCalculationId\n\nGet the details of a base for employment fund calculations.\n',
        operationId: 'GetBaseForCalculationByBaseForCalculationId',
      },
    },
  )
  .put(
    '/providers/employers/employees/employments/basesforcalculation/:baseforcalculationId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutBaseForCalculationByBaseForCalculationIdParams,
      headers: ProvidersModel.PutBaseForCalculationByBaseForCalculationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutBaseForCalculationByBaseForCalculationIdResponse400,
        401: ProvidersModel.PutBaseForCalculationByBaseForCalculationIdResponse401,
        403: ProvidersModel.PutBaseForCalculationByBaseForCalculationIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutBaseForCalculationByBaseForCalculationIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Base for calculation'],
        summary: 'Change the properties of a base for calculation',
        description:
          "__Activity name :__ PutBaseForCalculationByBaseForCalculationId\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL.\n\nEdit the properties of a base for calculation\n",
        operationId: 'PutBaseForCalculationByBaseForCalculationId',
      },
    },
  )
  .delete(
    '/providers/employers/employees/employments/basesforcalculation/:baseforcalculationId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteBaseForCalculationByBaseForCalculationIdParams,
      headers: ProvidersModel.DeleteBaseForCalculationByBaseForCalculationIdHeaders,
      response: {
        200: ProvidersModel.DeleteBaseForCalculationByBaseForCalculationIdResponse200,
        400: ProvidersModel.DeleteBaseForCalculationByBaseForCalculationIdResponse400,
        401: ProvidersModel.DeleteBaseForCalculationByBaseForCalculationIdResponse401,
        403: ProvidersModel.DeleteBaseForCalculationByBaseForCalculationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Base for calculation'],
        summary: 'Delete a specific record',
        description:
          '__Activity name :__ DeleteBaseForCalculationByBaseForCalculationId\n\nDelete an existing base for calculation\n',
        operationId: 'DeleteBaseForCalculationByBaseForCalculationId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/basesforemploymentfundcalculation/:baseforemploymentfundcalculationId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params:
        ProvidersModel.GetBaseForEmploymentFundCalculationByBaseForEmploymentFundCalculationIdParams,
      query:
        ProvidersModel.GetBaseForEmploymentFundCalculationByBaseForEmploymentFundCalculationIdQuery,
      headers:
        ProvidersModel.GetBaseForEmploymentFundCalculationByBaseForEmploymentFundCalculationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetBaseForEmploymentFundCalculationByBaseForEmploymentFundCalculationIdResponse400,
        401: ProvidersModel.GetBaseForEmploymentFundCalculationByBaseForEmploymentFundCalculationIdResponse401,
        403: ProvidersModel.GetBaseForEmploymentFundCalculationByBaseForEmploymentFundCalculationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Base for employment fund calculation'],
        summary: 'Details of an base for employment fund calculations',
        description:
          '__Activity name :__ GetBaseForEmploymentFundCalculationByBaseForEmploymentFundCalculationId\n\nGet the details of a base for employment fund calculations.\n',
        operationId: 'GetBaseForEmploymentFundCalculationByBaseForEmploymentFundCalculationId',
      },
    },
  )
  .put(
    '/providers/employers/employees/employments/basesforemploymentfundcalculation/:baseforemploymentfundcalculationId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params:
        ProvidersModel.PutBaseForEmploymentFundCalculationByBaseForEmploymentFundCalculationIdParams,
      headers:
        ProvidersModel.PutBaseForEmploymentFundCalculationByBaseForEmploymentFundCalculationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutBaseForEmploymentFundCalculationByBaseForEmploymentFundCalculationIdResponse400,
        401: ProvidersModel.PutBaseForEmploymentFundCalculationByBaseForEmploymentFundCalculationIdResponse401,
        403: ProvidersModel.PutBaseForEmploymentFundCalculationByBaseForEmploymentFundCalculationIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutBaseForEmploymentFundCalculationByBaseForEmploymentFundCalculationIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Base for employment fund calculation'],
        summary: 'Change the properties of a base for employment fund calculation',
        description:
          '__Activity name :__ PutBaseForEmploymentFundCalculationByBaseForEmploymentFundCalculationId\n\n__Metadata :__ Possible options for fields of the type "metadata" can be acquired (GET) by adding `/metadata` to the PUT URL.\n\nEdit the properties of a base for employment calculation\n',
        operationId: 'PutBaseForEmploymentFundCalculationByBaseForEmploymentFundCalculationId',
      },
    },
  )
  .delete(
    '/providers/employers/employees/employments/basesforemploymentfundcalculation/:baseforemploymentfundcalculationId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params:
        ProvidersModel.DeleteBaseForEmploymentFundCalculationByBaseForEmploymentFundCalculationIdParams,
      headers:
        ProvidersModel.DeleteBaseForEmploymentFundCalculationByBaseForEmploymentFundCalculationIdHeaders,
      response: {
        200: ProvidersModel.DeleteBaseForEmploymentFundCalculationByBaseForEmploymentFundCalculationIdResponse200,
        400: ProvidersModel.DeleteBaseForEmploymentFundCalculationByBaseForEmploymentFundCalculationIdResponse400,
        401: ProvidersModel.DeleteBaseForEmploymentFundCalculationByBaseForEmploymentFundCalculationIdResponse401,
        403: ProvidersModel.DeleteBaseForEmploymentFundCalculationByBaseForEmploymentFundCalculationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Base for employment fund calculation'],
        summary: 'Delete a specific record',
        description:
          '__Activity name :__ DeleteBaseForEmploymentFundCalculationByBaseForEmploymentFundCalculationId\n\nDelete an existing base for employment fund calculation\n',
        operationId: 'DeleteBaseForEmploymentFundCalculationByBaseForEmploymentFundCalculationId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/benefitsAndDeductions/:benefitsanddeductionsId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetBenefitsAndDeductionsBybenefitsAndDeductionsIdParams,
      headers: ProvidersModel.GetBenefitsAndDeductionsBybenefitsAndDeductionsIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetBenefitsAndDeductionsBybenefitsAndDeductionsIdResponse400,
        401: ProvidersModel.GetBenefitsAndDeductionsBybenefitsAndDeductionsIdResponse401,
        403: ProvidersModel.GetBenefitsAndDeductionsBybenefitsAndDeductionsIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Benefits and deductions'],
        summary: 'Detail of a benefit or deduction record',
        description:
          '__Activity name :__ GetBenefitsAndDeductionsBybenefitsAndDeductionsId\n\nGet a benefit or deduction for the employment\n',
        operationId: 'GetBenefitsAndDeductionsBybenefitsAndDeductionsId',
      },
    },
  )
  .put(
    '/providers/employers/employees/employments/benefitsAndDeductions/:benefitsanddeductionsId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutBenefitsAndDeductionsByBenefitsAndDeductionsIdParams,
      headers: ProvidersModel.PutBenefitsAndDeductionsByBenefitsAndDeductionsIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutBenefitsAndDeductionsByBenefitsAndDeductionsIdResponse400,
        401: ProvidersModel.PutBenefitsAndDeductionsByBenefitsAndDeductionsIdResponse401,
        403: ProvidersModel.PutBenefitsAndDeductionsByBenefitsAndDeductionsIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutBenefitsAndDeductionsByBenefitsAndDeductionsIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Benefits and deductions'],
        summary: 'Edit the details of a benefit or deduction record',
        description:
          "__Activity name :__ PutBenefitsAndDeductionsByBenefitsAndDeductionsId\n\nUpdate a benefit or deduction for the employment\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n",
        operationId: 'PutBenefitsAndDeductionsByBenefitsAndDeductionsId',
      },
    },
  )
  .delete(
    '/providers/employers/employees/employments/benefitsAndDeductions/:benefitsanddeductionsId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteBenefitsAndDeductionsByBenefitsAndDeductionsIdParams,
      headers: ProvidersModel.DeleteBenefitsAndDeductionsByBenefitsAndDeductionsIdHeaders,
      response: {
        200: ProvidersModel.DeleteBenefitsAndDeductionsByBenefitsAndDeductionsIdResponse200,
        400: ProvidersModel.DeleteBenefitsAndDeductionsByBenefitsAndDeductionsIdResponse400,
        401: ProvidersModel.DeleteBenefitsAndDeductionsByBenefitsAndDeductionsIdResponse401,
        403: ProvidersModel.DeleteBenefitsAndDeductionsByBenefitsAndDeductionsIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Benefits and deductions'],
        summary: 'Delete a specific benefit or deduction record',
        description:
          '__Activity name :__ DeleteBenefitsAndDeductionsByBenefitsAndDeductionsId\n\nDelete a benefit or deduction for the employment\n',
        operationId: 'DeleteBenefitsAndDeductionsByBenefitsAndDeductionsId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/benefitsinkind/:benefitInKindId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetBenefitInKindByBenefitInKindIdParams,
      query: ProvidersModel.GetBenefitInKindByBenefitInKindIdQuery,
      headers: ProvidersModel.GetBenefitInKindByBenefitInKindIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetBenefitInKindByBenefitInKindIdResponse400,
        401: ProvidersModel.GetBenefitInKindByBenefitInKindIdResponse401,
        403: ProvidersModel.GetBenefitInKindByBenefitInKindIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Benefit in kind'],
        summary: 'Details of an benefit in kind',
        description:
          '__Activity name :__ GetBenefitInKindByBenefitInKindId\n\nGet the details of a benefit in kind\n',
        operationId: 'GetBenefitInKindByBenefitInKindId',
      },
    },
  )
  .put(
    '/providers/employers/employees/employments/benefitsinkind/:benefitInKindId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutBenefitInKindByBenefitInKindIdParams,
      headers: ProvidersModel.PutBenefitInKindByBenefitInKindIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutBenefitInKindByBenefitInKindIdResponse400,
        401: ProvidersModel.PutBenefitInKindByBenefitInKindIdResponse401,
        403: ProvidersModel.PutBenefitInKindByBenefitInKindIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutBenefitInKindByBenefitInKindIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Benefit in kind'],
        summary: 'Edit a benefit in kind record',
        description:
          "__Activity name :__ PutBenefitInKindByBenefitInKindId\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding ` / metadata ` to the PUT URL.\n",
        operationId: 'PutBenefitInKindByBenefitInKindId',
      },
    },
  )
  .delete(
    '/providers/employers/employees/employments/benefitsinkind/:benefitInKindId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteBenefitInKindByBenefitInKindIdParams,
      headers: ProvidersModel.DeleteBenefitInKindByBenefitInKindIdHeaders,
      response: {
        200: ProvidersModel.DeleteBenefitInKindByBenefitInKindIdResponse200,
        400: ProvidersModel.DeleteBenefitInKindByBenefitInKindIdResponse400,
        401: ProvidersModel.DeleteBenefitInKindByBenefitInKindIdResponse401,
        403: ProvidersModel.DeleteBenefitInKindByBenefitInKindIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Benefit in kind'],
        summary: 'Delete a benefit in kind record',
        description:
          '__Activity name :__ DeleteBenefitInKindByBenefitInKindId\n\nDelete an existing benefit in kind record\n',
        operationId: 'DeleteBenefitInKindByBenefitInKindId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/companycars/:companyCarId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetCompanyCarByCompanyCarIdParams,
      headers: ProvidersModel.GetCompanyCarByCompanyCarIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetCompanyCarByCompanyCarIdResponse400,
        401: ProvidersModel.GetCompanyCarByCompanyCarIdResponse401,
        403: ProvidersModel.GetCompanyCarByCompanyCarIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Company car'],
        summary: 'Details of a company car record',
        description:
          '__Activity name:__ GetCompanyCarByCompanyCarId\n\n\n Get the details of a company car \n\n\nPlease note this resource is related for the registration of the company car for HRM purposes. This resource is NOT related to the registration of the fiscal company car(s) which is used in salary calculations.\n',
        operationId: 'GetCompanyCarByCompanyCarId',
      },
    },
  )
  .put(
    '/providers/employers/employees/employments/companycars/:companyCarId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutCompanyCarByCompanyCarIdParams,
      headers: ProvidersModel.PutCompanyCarByCompanyCarIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutCompanyCarByCompanyCarIdResponse400,
        401: ProvidersModel.PutCompanyCarByCompanyCarIdResponse401,
        403: ProvidersModel.PutCompanyCarByCompanyCarIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutCompanyCarByCompanyCarIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Company car'],
        summary: 'Edit the details of a company car record',
        description:
          "__Activity name:__ PutCompanyCarByCompanyCarId\n\n\n Edit the details for a company car record.\n\n\nPlease note this resource is related for the registration of the company car for HRM purposes. This resource is NOT related to the registration of the fiscal company car(s) which is used in salary calculations.\n\n\n __Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL.\n",
        operationId: 'PutCompanyCarByCompanyCarId',
      },
    },
  )
  .delete(
    '/providers/employers/employees/employments/companycars/:companyCarId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteCompanyCarByCompanyCarIdParams,
      headers: ProvidersModel.DeleteCompanyCarByCompanyCarIdHeaders,
      response: {
        200: ProvidersModel.DeleteCompanyCarByCompanyCarIdResponse200,
        400: ProvidersModel.DeleteCompanyCarByCompanyCarIdResponse400,
        401: ProvidersModel.DeleteCompanyCarByCompanyCarIdResponse401,
        403: ProvidersModel.DeleteCompanyCarByCompanyCarIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Company car'],
        summary: 'Delete a specific company car record',
        description:
          '__Activity name:__ DeleteCompanyCarByCompanyCarId\n\nDelete a company car record for the employment\n\nPlease note this resource is related for the registration of the company car for HRM purposes. This resource is NOT related to the registration of the fiscal company car(s) which is used in salary calculations.\n',
        operationId: 'DeleteCompanyCarByCompanyCarId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/costperhour/:costperhourId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetCostPerHourByCostPerHourIdParams,
      query: ProvidersModel.GetCostPerHourByCostPerHourIdQuery,
      headers: ProvidersModel.GetCostPerHourByCostPerHourIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetCostPerHourByCostPerHourIdResponse400,
        401: ProvidersModel.GetCostPerHourByCostPerHourIdResponse401,
        403: ProvidersModel.GetCostPerHourByCostPerHourIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Cost per hour'],
        summary: 'Details of cost per hour',
        description:
          '__Activity name :__ GetCostPerHourByCostPerHourId\n\nGet the details of a cost per hour record\n',
        operationId: 'GetCostPerHourByCostPerHourId',
      },
    },
  )
  .put(
    '/providers/employers/employees/employments/costperhour/:costperhourId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutCostperhourByCostperhourIdParams,
      query: ProvidersModel.PutCostperhourByCostperhourIdQuery,
      headers: ProvidersModel.PutCostperhourByCostperhourIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutCostperhourByCostperhourIdResponse400,
        401: ProvidersModel.PutCostperhourByCostperhourIdResponse401,
        403: ProvidersModel.PutCostperhourByCostperhourIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutCostperhourByCostperhourIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Cost per hour'],
        summary: 'Edit a cost per hour record',
        description:
          '__Activity name :__ PutCostperhourByCostperhourId\n\n__Metadata :__ No metadata.\n',
        operationId: 'PutCostperhourByCostperhourId',
      },
    },
  )
  .delete(
    '/providers/employers/employees/employments/costperhour/:costperhourId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteCostPerHourByCostPerHourIdParams,
      query: ProvidersModel.DeleteCostPerHourByCostPerHourIdQuery,
      headers: ProvidersModel.DeleteCostPerHourByCostPerHourIdHeaders,
      response: {
        200: ProvidersModel.DeleteCostPerHourByCostPerHourIdResponse200,
        400: ProvidersModel.DeleteCostPerHourByCostPerHourIdResponse400,
        401: ProvidersModel.DeleteCostPerHourByCostPerHourIdResponse401,
        403: ProvidersModel.DeleteCostPerHourByCostPerHourIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Cost per hour'],
        summary: 'Delete a cost per hour record',
        description:
          '__Activity name :__ DeleteCostPerHourByCostPerHourId\n\nDelete an existing cost per hour record\n',
        operationId: 'DeleteCostPerHourByCostPerHourId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/customfields/:employmentCustomFieldId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetEmploymentCustomFieldByEmploymentCustomFieldIdParams,
      query: ProvidersModel.GetEmploymentCustomFieldByEmploymentCustomFieldIdQuery,
      headers: ProvidersModel.GetEmploymentCustomFieldByEmploymentCustomFieldIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetEmploymentCustomFieldByEmploymentCustomFieldIdResponse400,
        401: ProvidersModel.GetEmploymentCustomFieldByEmploymentCustomFieldIdResponse401,
        403: ProvidersModel.GetEmploymentCustomFieldByEmploymentCustomFieldIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Employment custom field'],
        summary: 'Details of an employment custom field',
        description:
          '__Activity name :__ GetEmploymentCustomFieldByEmploymentCustomFieldId\n\nGet the details of a custom field\n',
        operationId: 'GetEmploymentCustomFieldByEmploymentCustomFieldId',
      },
    },
  )
  .put(
    '/providers/employers/employees/employments/customfields/:employmentCustomFieldId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutEmploymentCustomFieldByEmploymentCustomFieldIdParams,
      headers: ProvidersModel.PutEmploymentCustomFieldByEmploymentCustomFieldIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutEmploymentCustomFieldByEmploymentCustomFieldIdResponse400,
        401: ProvidersModel.PutEmploymentCustomFieldByEmploymentCustomFieldIdResponse401,
        403: ProvidersModel.PutEmploymentCustomFieldByEmploymentCustomFieldIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutEmploymentCustomFieldByEmploymentCustomFieldIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Employment custom field'],
        summary: 'Edit an employment custom field record',
        description:
          "__Activity name :__ PutEmploymentCustomFieldByEmploymentCustomFieldId\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding ` / metadata ` to the PUT URL.\n",
        operationId: 'PutEmploymentCustomFieldByEmploymentCustomFieldId',
      },
    },
  )
  .delete(
    '/providers/employers/employees/employments/customfields/:employmentCustomFieldId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteEmploymentCustomFieldByEmploymentCustomFieldIdParams,
      headers: ProvidersModel.DeleteEmploymentCustomFieldByEmploymentCustomFieldIdHeaders,
      response: {
        200: ProvidersModel.DeleteEmploymentCustomFieldByEmploymentCustomFieldIdResponse200,
        400: ProvidersModel.DeleteEmploymentCustomFieldByEmploymentCustomFieldIdResponse400,
        401: ProvidersModel.DeleteEmploymentCustomFieldByEmploymentCustomFieldIdResponse401,
        403: ProvidersModel.DeleteEmploymentCustomFieldByEmploymentCustomFieldIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Employment custom field'],
        summary: 'Delete an employment custom field record',
        description:
          '__Activity name :__ DeleteEmploymentCustomFieldByEmploymentCustomFieldId\n\nDelete an existing custom field record\n',
        operationId: 'DeleteEmploymentCustomFieldByEmploymentCustomFieldId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/customnotifications/:customNotificationId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetCustomNotificationByCustomNotificationIdParams,
      query: ProvidersModel.GetCustomNotificationByCustomNotificationIdQuery,
      headers: ProvidersModel.GetCustomNotificationByCustomNotificationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetCustomNotificationByCustomNotificationIdResponse400,
        401: ProvidersModel.GetCustomNotificationByCustomNotificationIdResponse401,
        403: ProvidersModel.GetCustomNotificationByCustomNotificationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Custom notification'],
        summary: 'Details of a custom notification',
        description:
          '__Activity name :__ GetCustomNotificationByCustomNotificationId\n\nGet the details of a custom notification\n',
        operationId: 'GetCustomNotificationByCustomNotificationId',
      },
    },
  )
  .put(
    '/providers/employers/employees/employments/customnotifications/:customNotificationId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutCustomNotificationByCustomNotificationIdParams,
      headers: ProvidersModel.PutCustomNotificationByCustomNotificationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutCustomNotificationByCustomNotificationIdResponse400,
        401: ProvidersModel.PutCustomNotificationByCustomNotificationIdResponse401,
        403: ProvidersModel.PutCustomNotificationByCustomNotificationIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutCustomNotificationByCustomNotificationIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Custom notification'],
        summary: 'Edit a custom notification record',
        description:
          "__Activity name :__ PutCustomNotificationByCustomNotificationId\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding ` / metadata ` to the PUT URL.\n",
        operationId: 'PutCustomNotificationByCustomNotificationId',
      },
    },
  )
  .delete(
    '/providers/employers/employees/employments/customnotifications/:customNotificationId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteCustomNotificationByCustomNotificationIdParams,
      headers: ProvidersModel.DeleteCustomNotificationByCustomNotificationIdHeaders,
      response: {
        200: ProvidersModel.DeleteCustomNotificationByCustomNotificationIdResponse200,
        400: ProvidersModel.DeleteCustomNotificationByCustomNotificationIdResponse400,
        401: ProvidersModel.DeleteCustomNotificationByCustomNotificationIdResponse401,
        403: ProvidersModel.DeleteCustomNotificationByCustomNotificationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Custom notification'],
        summary: 'Delete a custom notification record',
        description:
          '__Activity name :__ DeleteCustomNotificationByCustomNotificationId\n\nDelete an existing custom notification record\n',
        operationId: 'DeleteCustomNotificationByCustomNotificationId',
      },
    },
  )
  .patch('/providers/employers/employees/employments/declarations/process', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ProvidersModel.PatchProcessDeclarationsByDeclarationIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.PatchProcessDeclarationsByDeclarationIdResponse400,
      401: ProvidersModel.PatchProcessDeclarationsByDeclarationIdResponse401,
      403: ProvidersModel.PatchProcessDeclarationsByDeclarationIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Declarations'],
      summary: 'Process approved declarations',
      description:
        '__Activity name :__ PatchProcessDeclarationsByDeclarationId\n\nProcess approved declarations into the payrolling data.\n\nPlease check the description of the status-field in this resource to read about the workflow of declarations.\n',
      operationId: 'PatchProcessDeclarationsByDeclarationId',
    },
  })
  .patch('/providers/employers/employees/employments/declarations/review', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ProvidersModel.PatchReviewDeclarationsByDeclarationIdsHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.PatchReviewDeclarationsByDeclarationIdsResponse400,
      401: ProvidersModel.PatchReviewDeclarationsByDeclarationIdsResponse401,
      403: ProvidersModel.PatchReviewDeclarationsByDeclarationIdsResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Declarations'],
      summary: 'Review (accept or reject) open declarations',
      description:
        '__Activity name :__ PatchReviewDeclarationsByDeclarationIds\n\nReview (accept or reject) open declarations\n\nPlease check the description of the status-field in this resource to read about the workflow of declarations.\n',
      operationId: 'PatchReviewDeclarationsByDeclarationIds',
    },
  })
  .get(
    '/providers/employers/employees/employments/declarations/:declarationId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetDeclarationsByDeclarationIdParams,
      query: ProvidersModel.GetDeclarationsByDeclarationIdQuery,
      headers: ProvidersModel.GetDeclarationsByDeclarationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetDeclarationsByDeclarationIdResponse400,
        401: ProvidersModel.GetDeclarationsByDeclarationIdResponse401,
        403: ProvidersModel.GetDeclarationsByDeclarationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Declarations'],
        summary: 'Details of a declaration',
        description:
          '__Activity name :__ GetDeclarationsByDeclarationId\n\nGet the details of a declaration\n',
        operationId: 'GetDeclarationsByDeclarationId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/declarations/:declarationId/attachment',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetAttachmentByDeclarationIdParams,
      headers: ProvidersModel.GetAttachmentByDeclarationIdHeaders,
      response: {
        200: t.Void(),
        400: t.Void(),
        401: ProvidersModel.GetAttachmentByDeclarationIdResponse401,
        403: ProvidersModel.GetAttachmentByDeclarationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Declarations attachments'],
        summary: 'Download attachment',
        description:
          '__Activity name :__ GetAttachmentByDeclarationId\n\nDownload the attachment (via Qwoater) for the given declarationId. In case no attachment is know the service will return a 404.\n',
        operationId: 'GetAttachmentByDeclarationId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/declarations/:declarationId/audittrail',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetDeclarationAuditTrailByDeclarationIdParams,
      query: ProvidersModel.GetDeclarationAuditTrailByDeclarationIdQuery,
      headers: ProvidersModel.GetDeclarationAuditTrailByDeclarationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetDeclarationAuditTrailByDeclarationIdResponse400,
        401: ProvidersModel.GetDeclarationAuditTrailByDeclarationIdResponse401,
        403: ProvidersModel.GetDeclarationAuditTrailByDeclarationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Declarations'],
        summary: 'Audit trail of a declaration',
        description:
          '__Activity name :__ GetDeclarationAuditTrailByDeclarationId\n\nGet the audit trail of a declaration\n',
        operationId: 'GetDeclarationAuditTrailByDeclarationId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/deviatingawfcontributions/:deviatingAwfContributionId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetDeviatingAwfContributionByDeviatingAwfContributionIdParams,
      headers: ProvidersModel.GetDeviatingAwfContributionByDeviatingAwfContributionIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetDeviatingAwfContributionByDeviatingAwfContributionIdResponse400,
        401: ProvidersModel.GetDeviatingAwfContributionByDeviatingAwfContributionIdResponse401,
        403: ProvidersModel.GetDeviatingAwfContributionByDeviatingAwfContributionIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Deviating AWF Contribution'],
        summary: 'Details of a Deviating AWF contributions record',
        description:
          '__Activity name:__ GetDeviatingAwfContributionByDeviatingAwfContributionId\n\nGet the details of a Deviating AWF contributions record\n',
        operationId: 'GetDeviatingAwfContributionByDeviatingAwfContributionId',
      },
    },
  )
  .put(
    '/providers/employers/employees/employments/deviatingawfcontributions/:deviatingAwfContributionId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutDeviatingAwfContributionByDeviatingAwfContributionIdParams,
      headers: ProvidersModel.PutDeviatingAwfContributionByDeviatingAwfContributionIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutDeviatingAwfContributionByDeviatingAwfContributionIdResponse400,
        401: ProvidersModel.PutDeviatingAwfContributionByDeviatingAwfContributionIdResponse401,
        403: ProvidersModel.PutDeviatingAwfContributionByDeviatingAwfContributionIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutDeviatingAwfContributionByDeviatingAwfContributionIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Deviating AWF Contribution'],
        summary: 'Edit the details of a Deviating AWF contributions record',
        description:
          "__Activity name:__ PutDeviatingAwfContributionByDeviatingAwfContributionId\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding ` / metadata ` to the PUT URL.\n\nEdit the details for a Deviating AWF contribution record\n",
        operationId: 'PutDeviatingAwfContributionByDeviatingAwfContributionId',
      },
    },
  )
  .delete(
    '/providers/employers/employees/employments/deviatingawfcontributions/:deviatingAwfContributionId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteDeviatingAwfContributionByDeviatingAwfContributionIdParams,
      headers: ProvidersModel.DeleteDeviatingAwfContributionByDeviatingAwfContributionIdHeaders,
      response: {
        200: ProvidersModel.DeleteDeviatingAwfContributionByDeviatingAwfContributionIdResponse200,
        400: ProvidersModel.DeleteDeviatingAwfContributionByDeviatingAwfContributionIdResponse400,
        401: ProvidersModel.DeleteDeviatingAwfContributionByDeviatingAwfContributionIdResponse401,
        403: ProvidersModel.DeleteDeviatingAwfContributionByDeviatingAwfContributionIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Deviating AWF Contribution'],
        summary: 'Delete a specific Deviating AWF contributions record',
        description:
          '__Activity name:__ DeleteDeviatingAwfContributionByDeviatingAwfContributionId\n\nDelete a Deviating AWF contribution record for the employment\n',
        operationId: 'DeleteDeviatingAwfContributionByDeviatingAwfContributionId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/deviatinghourlywages/:deviatingHourlyWageId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetDeviatingHourlyWageByDeviatingHourlyWageIdParams,
      query: ProvidersModel.GetDeviatingHourlyWageByDeviatingHourlyWageIdQuery,
      headers: ProvidersModel.GetDeviatingHourlyWageByDeviatingHourlyWageIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetDeviatingHourlyWageByDeviatingHourlyWageIdResponse400,
        401: ProvidersModel.GetDeviatingHourlyWageByDeviatingHourlyWageIdResponse401,
        403: ProvidersModel.GetDeviatingHourlyWageByDeviatingHourlyWageIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Deviating hourly wage'],
        summary: 'Details of an deviating hourly wage',
        description:
          '__Activity name :__ GetDeviatingHourlyWageByDeviatingHourlyWageId\n\nGet the details of a deviating hourly wage\n',
        operationId: 'GetDeviatingHourlyWageByDeviatingHourlyWageId',
      },
    },
  )
  .put(
    '/providers/employers/employees/employments/deviatinghourlywages/:deviatingHourlyWageId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutDeviatingHourlyWageByDeviatingHourlyWageIdParams,
      headers: ProvidersModel.PutDeviatingHourlyWageByDeviatingHourlyWageIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutDeviatingHourlyWageByDeviatingHourlyWageIdResponse400,
        401: ProvidersModel.PutDeviatingHourlyWageByDeviatingHourlyWageIdResponse401,
        403: ProvidersModel.PutDeviatingHourlyWageByDeviatingHourlyWageIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutDeviatingHourlyWageByDeviatingHourlyWageIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Deviating hourly wage'],
        summary: 'Edit a deviating hourly wage record',
        description:
          '__Activity name :__ PutDeviatingHourlyWageByDeviatingHourlyWageId\n\n__Metadata :__ No metadata as `payrollComponent` is read only in the PUT.\n',
        operationId: 'PutDeviatingHourlyWageByDeviatingHourlyWageId',
      },
    },
  )
  .delete(
    '/providers/employers/employees/employments/deviatinghourlywages/:deviatingHourlyWageId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteDeviatingHourlyWageByDeviatingHourlyWageIdParams,
      headers: ProvidersModel.DeleteDeviatingHourlyWageByDeviatingHourlyWageIdHeaders,
      response: {
        200: ProvidersModel.DeleteDeviatingHourlyWageByDeviatingHourlyWageIdResponse200,
        400: ProvidersModel.DeleteDeviatingHourlyWageByDeviatingHourlyWageIdResponse400,
        401: ProvidersModel.DeleteDeviatingHourlyWageByDeviatingHourlyWageIdResponse401,
        403: ProvidersModel.DeleteDeviatingHourlyWageByDeviatingHourlyWageIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Deviating hourly wage'],
        summary: 'Delete a deviating hourly wage record',
        description:
          '__Activity name :__ DeleteDeviatingHourlyWageByDeviatingHourlyWageId\n\nDelete an existing deviating hourly wage record\n',
        operationId: 'DeleteDeviatingHourlyWageByDeviatingHourlyWageId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/employmentfunds/:employmentFundId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetEmploymentFundByEmploymentFundIdParams,
      query: ProvidersModel.GetEmploymentFundByEmploymentFundIdQuery,
      headers: ProvidersModel.GetEmploymentFundByEmploymentFundIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetEmploymentFundByEmploymentFundIdResponse400,
        401: ProvidersModel.GetEmploymentFundByEmploymentFundIdResponse401,
        403: ProvidersModel.GetEmploymentFundByEmploymentFundIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Employment funds'],
        summary: 'Details of an employment fund',
        description:
          '__Activity name :__ GetEmploymentFundByEmploymentFundId\n\nGet the details of an employment fund\n',
        operationId: 'GetEmploymentFundByEmploymentFundId',
      },
    },
  )
  .put(
    '/providers/employers/employees/employments/employmentfunds/:employmentFundId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutEmploymentFundByEmploymentFundIdParams,
      headers: ProvidersModel.PutEmploymentFundByEmploymentFundIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutEmploymentFundByEmploymentFundIdResponse400,
        401: ProvidersModel.PutEmploymentFundByEmploymentFundIdResponse401,
        403: ProvidersModel.PutEmploymentFundByEmploymentFundIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutEmploymentFundByEmploymentFundIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Employment funds'],
        summary: 'Edit a employment fund record',
        description:
          '__Activity name :__ PutEmploymentFundByEmploymentFundId\n\n__Metadata :__ Possible options for fields of the type "metadata" can be acquired (GET) by adding `/metadata` to the PUT URL.\n',
        operationId: 'PutEmploymentFundByEmploymentFundId',
      },
    },
  )
  .delete(
    '/providers/employers/employees/employments/employmentfunds/:employmentFundId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteEmploymentFundByEmploymentFundIdParams,
      headers: ProvidersModel.DeleteEmploymentFundByEmploymentFundIdHeaders,
      response: {
        200: ProvidersModel.DeleteEmploymentFundByEmploymentFundIdResponse200,
        400: ProvidersModel.DeleteEmploymentFundByEmploymentFundIdResponse400,
        401: ProvidersModel.DeleteEmploymentFundByEmploymentFundIdResponse401,
        403: ProvidersModel.DeleteEmploymentFundByEmploymentFundIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Employment funds'],
        summary: 'Delete a specific employment fund record',
        description:
          '__Activity name :__ DeleteEmploymentFundByEmploymentFundId\n\nDelete an existing employment fund record.\n',
        operationId: 'DeleteEmploymentFundByEmploymentFundId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/fiscalcompanycars/:fiscalCompanyCarId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetFiscalCompanyCarByFiscalCompanyCarIdParams,
      headers: ProvidersModel.GetFiscalCompanyCarByFiscalCompanyCarIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetFiscalCompanyCarByFiscalCompanyCarIdResponse400,
        401: ProvidersModel.GetFiscalCompanyCarByFiscalCompanyCarIdResponse401,
        403: ProvidersModel.GetFiscalCompanyCarByFiscalCompanyCarIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Fiscal company car'],
        summary: 'Details of a fiscal company car record',
        description:
          '__Activity name:__ GetFiscalCompanyCarByFiscalCompanyCarId\n\n\n Get the details of fiscal company car \n\n\n Please note this resource is related for the registration of the company car for tax purposes.\n This is NOT directly related to the registration of the company car(s) related to the HRM-module Verstrekking\n',
        operationId: 'GetFiscalCompanyCarByFiscalCompanyCarId',
      },
    },
  )
  .put(
    '/providers/employers/employees/employments/fiscalcompanycars/:fiscalCompanyCarId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutFiscalCompanyCarByFiscalCompanyCarIdParams,
      headers: ProvidersModel.PutFiscalCompanyCarByFiscalCompanyCarIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutFiscalCompanyCarByFiscalCompanyCarIdResponse400,
        401: ProvidersModel.PutFiscalCompanyCarByFiscalCompanyCarIdResponse401,
        403: ProvidersModel.PutFiscalCompanyCarByFiscalCompanyCarIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutFiscalCompanyCarByFiscalCompanyCarIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Fiscal company car'],
        summary: 'Edit the details of a fiscal company car record',
        description:
          "__Activity name:__ PutFiscalCompanyCarByFiscalCompanyCarId\n\n\n Edit the details for a fiscal company car record.\n\n\n Please note this resource is related for the registration of the company car for tax purposes.\n This is NOT directly related to the registration of the company car(s) related to the HRM-module Verstrekking\n\n\n __Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL.\n",
        operationId: 'PutFiscalCompanyCarByFiscalCompanyCarId',
      },
    },
  )
  .delete(
    '/providers/employers/employees/employments/fiscalcompanycars/:fiscalCompanyCarId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteFiscalCompanyCarByFiscalCompanyCarIdParams,
      headers: ProvidersModel.DeleteFiscalCompanyCarByFiscalCompanyCarIdHeaders,
      response: {
        200: ProvidersModel.DeleteFiscalCompanyCarByFiscalCompanyCarIdResponse200,
        400: ProvidersModel.DeleteFiscalCompanyCarByFiscalCompanyCarIdResponse400,
        401: ProvidersModel.DeleteFiscalCompanyCarByFiscalCompanyCarIdResponse401,
        403: ProvidersModel.DeleteFiscalCompanyCarByFiscalCompanyCarIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Fiscal company car'],
        summary: 'Delete a specific fiscal company car record',
        description:
          '__Activity name:__ DeleteFiscalCompanyCarByFiscalCompanyCarId\n\nDelete a fiscal company car record for the employment\n\nPlease note this resource is related for the registration of the company car for tax purposes. This is NOT directly related to the registration of the company car(s) related to the HRM-module Verstrekking\n',
        operationId: 'DeleteFiscalCompanyCarByFiscalCompanyCarId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/fiscalproperties/:fiscalPropertiesId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetFiscalPropertiesByFiscalPropertiesIdParams,
      headers: ProvidersModel.GetFiscalPropertiesByFiscalPropertiesIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetFiscalPropertiesByFiscalPropertiesIdResponse400,
        401: ProvidersModel.GetFiscalPropertiesByFiscalPropertiesIdResponse401,
        403: ProvidersModel.GetFiscalPropertiesByFiscalPropertiesIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Fiscal properties'],
        summary: 'Details of a fiscal record',
        description:
          '__Activity name:__ GetFiscalPropertiesByFiscalPropertiesId\n\nGet the details of fiscal\n',
        operationId: 'GetFiscalPropertiesByFiscalPropertiesId',
      },
    },
  )
  .put(
    '/providers/employers/employees/employments/fiscalproperties/:fiscalPropertiesId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutFiscalPropertiesByFiscalPropertiesIdParams,
      headers: ProvidersModel.PutFiscalPropertiesByFiscalPropertiesIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutFiscalPropertiesByFiscalPropertiesIdResponse400,
        401: ProvidersModel.PutFiscalPropertiesByFiscalPropertiesIdResponse401,
        403: ProvidersModel.PutFiscalPropertiesByFiscalPropertiesIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutFiscalPropertiesByFiscalPropertiesIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Fiscal properties'],
        summary: 'Edit the details of a fiscal record',
        description:
          "__Activity name:__ PutFiscalPropertiesByFiscalPropertiesId\n\nEdit the details for a fiscal properties record\n\nPossible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL.\n",
        operationId: 'PutFiscalPropertiesByFiscalPropertiesId',
      },
    },
  )
  .delete(
    '/providers/employers/employees/employments/fiscalproperties/:fiscalPropertiesId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteFiscalPropertiesByFiscalPropertiesIdParams,
      headers: ProvidersModel.DeleteFiscalPropertiesByFiscalPropertiesIdHeaders,
      response: {
        200: ProvidersModel.DeleteFiscalPropertiesByFiscalPropertiesIdResponse200,
        400: ProvidersModel.DeleteFiscalPropertiesByFiscalPropertiesIdResponse400,
        401: ProvidersModel.DeleteFiscalPropertiesByFiscalPropertiesIdResponse401,
        403: ProvidersModel.DeleteFiscalPropertiesByFiscalPropertiesIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Fiscal properties'],
        summary: 'Delete a specific fiscal properties record',
        description:
          '__Activity name:__ DeleteFiscalPropertiesByFiscalPropertiesId\n\nDelete a fiscal properties record for the employment\n',
        operationId: 'DeleteFiscalPropertiesByFiscalPropertiesId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/healthcareinsuranceactconfigurations/:healthcareInsuranceActConfigurationId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params:
        ProvidersModel.GetHealthcareInsuranceActConfigurationByHealthcareInsuranceActConfigurationIdParams,
      headers:
        ProvidersModel.GetHealthcareInsuranceActConfigurationByHealthcareInsuranceActConfigurationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetHealthcareInsuranceActConfigurationByHealthcareInsuranceActConfigurationIdResponse400,
        401: ProvidersModel.GetHealthcareInsuranceActConfigurationByHealthcareInsuranceActConfigurationIdResponse401,
        403: ProvidersModel.GetHealthcareInsuranceActConfigurationByHealthcareInsuranceActConfigurationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Healthcare Insurance Act'],
        summary: 'Details of a Healthcare Insurance Act record',
        description:
          '__Activity name:__ GetHealthcareInsuranceActConfigurationByHealthcareInsuranceActConfigurationId\n\nGet the details of a Healthcare Insurance Act configuration record\n',
        operationId:
          'GetHealthcareInsuranceActConfigurationByHealthcareInsuranceActConfigurationId',
      },
    },
  )
  .put(
    '/providers/employers/employees/employments/healthcareinsuranceactconfigurations/:healthcareInsuranceActConfigurationId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params:
        ProvidersModel.PutHealthcareInsuranceActConfigurationByHealthcareInsuranceActConfigurationIdParams,
      headers:
        ProvidersModel.PutHealthcareInsuranceActConfigurationByHealthcareInsuranceActConfigurationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutHealthcareInsuranceActConfigurationByHealthcareInsuranceActConfigurationIdResponse400,
        401: ProvidersModel.PutHealthcareInsuranceActConfigurationByHealthcareInsuranceActConfigurationIdResponse401,
        403: ProvidersModel.PutHealthcareInsuranceActConfigurationByHealthcareInsuranceActConfigurationIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutHealthcareInsuranceActConfigurationByHealthcareInsuranceActConfigurationIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Healthcare Insurance Act'],
        summary: 'Edit the details of a Healthcare Insurance Act record',
        description:
          "__Activity name:__ PutHealthcareInsuranceActConfigurationByHealthcareInsuranceActConfigurationId\n\nEdit the details for a Healthcare Insurance Act record\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL.\n",
        operationId:
          'PutHealthcareInsuranceActConfigurationByHealthcareInsuranceActConfigurationId',
      },
    },
  )
  .delete(
    '/providers/employers/employees/employments/healthcareinsuranceactconfigurations/:healthcareInsuranceActConfigurationId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params:
        ProvidersModel.DeleteHealthcareInsuranceActConfigurationByHealthcareInsuranceActConfigurationIdParams,
      headers:
        ProvidersModel.DeleteHealthcareInsuranceActConfigurationByHealthcareInsuranceActConfigurationIdHeaders,
      response: {
        200: ProvidersModel.DeleteHealthcareInsuranceActConfigurationByHealthcareInsuranceActConfigurationIdResponse200,
        400: ProvidersModel.DeleteHealthcareInsuranceActConfigurationByHealthcareInsuranceActConfigurationIdResponse400,
        401: ProvidersModel.DeleteHealthcareInsuranceActConfigurationByHealthcareInsuranceActConfigurationIdResponse401,
        403: ProvidersModel.DeleteHealthcareInsuranceActConfigurationByHealthcareInsuranceActConfigurationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Healthcare Insurance Act'],
        summary: 'Delete a specific Healthcare Insurance Act record',
        description:
          '__Activity name:__ DeleteHealthcareInsuranceActConfigurationByHealthcareInsuranceActConfigurationId\n\nDelete a Healthcare Insurance Act record for the employment\n',
        operationId:
          'DeleteHealthcareInsuranceActConfigurationByHealthcareInsuranceActConfigurationId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/journalallocations/:journalAllocationId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetJournalAllocationByJournalAllocationIdParams,
      headers: ProvidersModel.GetJournalAllocationByJournalAllocationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetJournalAllocationByJournalAllocationIdResponse400,
        401: ProvidersModel.GetJournalAllocationByJournalAllocationIdResponse401,
        403: ProvidersModel.GetJournalAllocationByJournalAllocationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Journal allocation'],
        summary: 'Details of a journal allocation',
        description:
          '__Activity name:__ GetJournalAllocationByJournalAllocationId\n\nGet the details of a financial journal allocation record (journaliseren module). \n',
        operationId: 'GetJournalAllocationByJournalAllocationId',
      },
    },
  )
  .put(
    '/providers/employers/employees/employments/journalallocations/:journalAllocationId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutJournalAllocationByJournalAllocationIdParams,
      headers: ProvidersModel.PutJournalAllocationByJournalAllocationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutJournalAllocationByJournalAllocationIdResponse400,
        401: ProvidersModel.PutJournalAllocationByJournalAllocationIdResponse401,
        403: ProvidersModel.PutJournalAllocationByJournalAllocationIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutJournalAllocationByJournalAllocationIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Journal allocation'],
        summary: 'Edit the details of a journal allocation record',
        description:
          "__Activity name:__ PutJournalAllocationByJournalAllocationId\n\nEdit the details of a financial journal allocation record (journaliseren module)\n\n* Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL.\n* Possible options dependent on a specific `startPeriod` can be acquired via `/metadata/year/{year}/period/{period}`\n",
        operationId: 'PutJournalAllocationByJournalAllocationId',
      },
    },
  )
  .delete(
    '/providers/employers/employees/employments/journalallocations/:journalAllocationId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteJournalAllocationByJournalAllocationIdParams,
      headers: ProvidersModel.DeleteJournalAllocationByJournalAllocationIdHeaders,
      response: {
        200: ProvidersModel.DeleteJournalAllocationByJournalAllocationIdResponse200,
        400: ProvidersModel.DeleteJournalAllocationByJournalAllocationIdResponse400,
        401: ProvidersModel.DeleteJournalAllocationByJournalAllocationIdResponse401,
        403: ProvidersModel.DeleteJournalAllocationByJournalAllocationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Journal allocation'],
        summary: 'Delete a specific journal allocation record',
        description:
          '__Activity name:__ DeleteJournalAllocationByJournalAllocationId\n\nDelete a journal allocation record\n',
        operationId: 'DeleteJournalAllocationByJournalAllocationId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/leave/:leaveId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetLeaveByLeaveIdParams,
      query: ProvidersModel.GetLeaveByLeaveIdQuery,
      headers: ProvidersModel.GetLeaveByLeaveIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetLeaveByLeaveIdResponse400,
        401: ProvidersModel.GetLeaveByLeaveIdResponse401,
        403: ProvidersModel.GetLeaveByLeaveIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Leave'],
        summary: 'A single leave entry',
        description:
          '__Activity name :__ GetLeaveByLeaveId\n\nReturns one leave entry (either addition or subtraction).',
        operationId: 'GetLeaveByLeaveId',
      },
    },
  )
  .put('/providers/employers/employees/employments/leave/:leaveId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PutLeaveByLeaveIdParams,
    headers: ProvidersModel.PutLeaveByLeaveIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.PutLeaveByLeaveIdResponse400,
      401: ProvidersModel.PutLeaveByLeaveIdResponse401,
      403: ProvidersModel.PutLeaveByLeaveIdResponse403,
      404: t.Void(),
      409: ProvidersModel.PutLeaveByLeaveIdResponse409,
      500: t.Void(),
    },
    detail: {
      tags: ['Leave'],
      summary: 'Edit the details of a leave',
      description: '__Activity name :__ PutLeaveByLeaveId\n\nEdit the details of a leave\n',
      operationId: 'PutLeaveByLeaveId',
    },
  })
  .delete(
    '/providers/employers/employees/employments/leave/:leaveId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteLeaveByLeaveIdParams,
      headers: ProvidersModel.DeleteLeaveByLeaveIdHeaders,
      response: {
        200: ProvidersModel.DeleteLeaveByLeaveIdResponse200,
        400: ProvidersModel.DeleteLeaveByLeaveIdResponse400,
        401: ProvidersModel.DeleteLeaveByLeaveIdResponse401,
        403: ProvidersModel.DeleteLeaveByLeaveIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Leave'],
        summary: 'Delete a specific leave record',
        description:
          '__Activity name :__ DeleteLeaveByLeaveId\n\nDelete an existing Leave record\n',
        operationId: 'DeleteLeaveByLeaveId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/leave/:leaveId/metadata',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetLeaveMetadataByLeaveIdParams,
      query: ProvidersModel.GetLeaveMetadataByLeaveIdQuery,
      headers: ProvidersModel.GetLeaveMetadataByLeaveIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetLeaveMetadataByLeaveIdResponse400,
        401: ProvidersModel.GetLeaveMetadataByLeaveIdResponse401,
        403: ProvidersModel.GetLeaveMetadataByLeaveIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Leave'],
        summary: 'Get the values for the metadata fields',
        description:
          '__Activity name :__ GetLeaveMetadataByLeaveId\n\nReturns the metadata values for all the metadata fields.\n',
        operationId: 'GetLeaveMetadataByLeaveId',
      },
    },
  )
  .patch('/providers/employers/employees/employments/leaverequests', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ProvidersModel.PatchLeaveRequestsByLeaveRequestIdsHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.PatchLeaveRequestsByLeaveRequestIdsResponse400,
      401: ProvidersModel.PatchLeaveRequestsByLeaveRequestIdsResponse401,
      403: ProvidersModel.PatchLeaveRequestsByLeaveRequestIdsResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Leave request'],
      summary: 'Change the status of leave requests',
      description:
        "__Activity name :__ PatchLeaveRequestsByLeaveRequestIds\n\nThis endpoints changes the status of the list of leave requests provided in the request body to the provided status. The leave requests are processed one by one. The leave requests that had no error's will be commited to the database while those with an error will be skipped. If an error occured the service will return a 400 bad request with a message explaining what error occured for what ID (GUID).  The leave requests that where processed succesfully will not be returned in te response.\n",
      operationId: 'PatchLeaveRequestsByLeaveRequestIds',
    },
  })
  .get(
    '/providers/employers/employees/employments/leaverequests/:leaveRequestId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetLeaveRequestByLeaveRequestIdParams,
      query: ProvidersModel.GetLeaveRequestByLeaveRequestIdQuery,
      headers: ProvidersModel.GetLeaveRequestByLeaveRequestIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetLeaveRequestByLeaveRequestIdResponse400,
        401: ProvidersModel.GetLeaveRequestByLeaveRequestIdResponse401,
        403: ProvidersModel.GetLeaveRequestByLeaveRequestIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Leave request'],
        summary: 'Details of a leave request',
        description:
          '__Activity name :__ GetLeaveRequestByLeaveRequestId\n\nGet the details of a single leave request\n',
        operationId: 'GetLeaveRequestByLeaveRequestId',
      },
    },
  )
  .put(
    '/providers/employers/employees/employments/leaverequests/:leaveRequestId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutLeaveRequestByLeaveRequestIdParams,
      headers: ProvidersModel.PutLeaveRequestByLeaveRequestIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutLeaveRequestByLeaveRequestIdResponse400,
        401: ProvidersModel.PutLeaveRequestByLeaveRequestIdResponse401,
        403: ProvidersModel.PutLeaveRequestByLeaveRequestIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutLeaveRequestByLeaveRequestIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Leave request'],
        summary: 'Change the details of a leave request',
        description:
          '__Activity name :__ PutLeaveRequestByLeaveRequestId\n   \n\nChange the details of a Leave request\n\n__Important:__ A PUT is only allowed when the leave requests is in the status "submitted"/"ingediend". Only the field of `commentHandler`  may be editied in other statuses.\n',
        operationId: 'PutLeaveRequestByLeaveRequestId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/notes/:noteId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetEmploymentNoteByNoteIdParams,
      query: ProvidersModel.GetEmploymentNoteByNoteIdQuery,
      headers: ProvidersModel.GetEmploymentNoteByNoteIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetEmploymentNoteByNoteIdResponse400,
        401: ProvidersModel.GetEmploymentNoteByNoteIdResponse401,
        403: ProvidersModel.GetEmploymentNoteByNoteIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Employment notes'],
        summary: 'Details of an employment note',
        description:
          '__Activity name :__ GetEmploymentNoteByNoteId\n\nGet the details of an employment note\n',
        operationId: 'GetEmploymentNoteByNoteId',
      },
    },
  )
  .put('/providers/employers/employees/employments/notes/:noteId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PutEmploymentNoteByNoteIdParams,
    headers: ProvidersModel.PutEmploymentNoteByNoteIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.PutEmploymentNoteByNoteIdResponse400,
      401: ProvidersModel.PutEmploymentNoteByNoteIdResponse401,
      403: ProvidersModel.PutEmploymentNoteByNoteIdResponse403,
      404: t.Void(),
      409: ProvidersModel.PutEmploymentNoteByNoteIdResponse409,
      500: t.Void(),
    },
    detail: {
      tags: ['Employment notes'],
      summary: 'Edit an employment note record',
      description:
        "__Activity name :__ PutEmploymentNoteByNoteId\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding ` / metadata ` to the PUT URL.\n",
      operationId: 'PutEmploymentNoteByNoteId',
    },
  })
  .delete('/providers/employers/employees/employments/notes/:noteId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.DeleteEmploymentNoteByNoteIdParams,
    headers: ProvidersModel.DeleteEmploymentNoteByNoteIdHeaders,
    response: {
      200: ProvidersModel.DeleteEmploymentNoteByNoteIdResponse200,
      400: ProvidersModel.DeleteEmploymentNoteByNoteIdResponse400,
      401: ProvidersModel.DeleteEmploymentNoteByNoteIdResponse401,
      403: ProvidersModel.DeleteEmploymentNoteByNoteIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employment notes'],
      summary: 'Delete an employment note record',
      description:
        '__Activity name :__ DeleteEmploymentNoteByNoteId\n\nDelete an existing note record\n',
      operationId: 'DeleteEmploymentNoteByNoteId',
    },
  })
  .get(
    '/providers/employers/employees/employments/organizationalentities/:organizationalEntityId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetOrganizationalEntityByOrganizationalEntityIdParams,
      headers: ProvidersModel.GetOrganizationalEntityByOrganizationalEntityIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetOrganizationalEntityByOrganizationalEntityIdResponse400,
        401: ProvidersModel.GetOrganizationalEntityByOrganizationalEntityIdResponse401,
        403: ProvidersModel.GetOrganizationalEntityByOrganizationalEntityIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Organizational entity'],
        summary: 'Details of an organizational entity',
        description:
          '__Activity name:__ GetOrganizationalEntityByOrganizationalEntityId\n\nGet the details of organizational entity\n',
        operationId: 'GetOrganizationalEntityByOrganizationalEntityId',
      },
    },
  )
  .put(
    '/providers/employers/employees/employments/organizationalentities/:organizationalEntityId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutOrganizationalEntityByOrganizationalEntityIdParams,
      headers: ProvidersModel.PutOrganizationalEntityByOrganizationalEntityIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutOrganizationalEntityByOrganizationalEntityIdResponse400,
        401: ProvidersModel.PutOrganizationalEntityByOrganizationalEntityIdResponse401,
        403: ProvidersModel.PutOrganizationalEntityByOrganizationalEntityIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutOrganizationalEntityByOrganizationalEntityIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Organizational entity'],
        summary: 'Edit the details of an organizational entity',
        description:
          "__Activity name:__ PutOrganizationalEntityByOrganizationalEntityId\n\nEdit the details for an organizational entity\n\nPossible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL.\n",
        operationId: 'PutOrganizationalEntityByOrganizationalEntityId',
      },
    },
  )
  .delete(
    '/providers/employers/employees/employments/organizationalentities/:organizationalEntityId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteOrganizationalEntityByOrganizationalEntityIdParams,
      headers: ProvidersModel.DeleteOrganizationalEntityByOrganizationalEntityIdHeaders,
      response: {
        200: ProvidersModel.DeleteOrganizationalEntityByOrganizationalEntityIdResponse200,
        400: ProvidersModel.DeleteOrganizationalEntityByOrganizationalEntityIdResponse400,
        401: ProvidersModel.DeleteOrganizationalEntityByOrganizationalEntityIdResponse401,
        403: ProvidersModel.DeleteOrganizationalEntityByOrganizationalEntityIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Organizational entity'],
        summary: 'Delete a specific organizational entity record',
        description:
          '__Activity name:__ DeleteOrganizationalEntityByOrganizationalEntityId\n\nDelete a organizational entity for the employment\n',
        operationId: 'DeleteOrganizationalEntityByOrganizationalEntityId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/otherPayrollVariables/:otherPayrollVariablesId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetOtherPayrollVariablesByOtherPayrollVariablesIdParams,
      query: ProvidersModel.GetOtherPayrollVariablesByOtherPayrollVariablesIdQuery,
      headers: ProvidersModel.GetOtherPayrollVariablesByOtherPayrollVariablesIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetOtherPayrollVariablesByOtherPayrollVariablesIdResponse400,
        401: ProvidersModel.GetOtherPayrollVariablesByOtherPayrollVariablesIdResponse401,
        403: ProvidersModel.GetOtherPayrollVariablesByOtherPayrollVariablesIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Other payroll variables'],
        summary: 'Details of other payroll variables for an employment',
        description:
          '__Activity name :__ GetOtherPayrollVariablesByOtherPayrollVariablesId\n\nGet the details of other payroll variables for an employment\n',
        operationId: 'GetOtherPayrollVariablesByOtherPayrollVariablesId',
      },
    },
  )
  .put(
    '/providers/employers/employees/employments/otherPayrollVariables/:otherPayrollVariablesId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutOtherPayrollVariablesByOtherPayrollVariablesIdParams,
      headers: ProvidersModel.PutOtherPayrollVariablesByOtherPayrollVariablesIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutOtherPayrollVariablesByOtherPayrollVariablesIdResponse400,
        401: ProvidersModel.PutOtherPayrollVariablesByOtherPayrollVariablesIdResponse401,
        403: ProvidersModel.PutOtherPayrollVariablesByOtherPayrollVariablesIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutOtherPayrollVariablesByOtherPayrollVariablesIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Other payroll variables'],
        summary: 'Change the details of an other payroll variables record',
        description:
          "__Activity name :__ PutOtherPayrollVariablesByOtherPayrollVariablesId\n\nChange the details of an other payroll variables record\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL.\n",
        operationId: 'PutOtherPayrollVariablesByOtherPayrollVariablesId',
      },
    },
  )
  .delete(
    '/providers/employers/employees/employments/otherPayrollVariables/:otherPayrollVariablesId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteOtherPayrollVariablesByOtherPayrollVariablesIdParams,
      headers: ProvidersModel.DeleteOtherPayrollVariablesByOtherPayrollVariablesIdHeaders,
      response: {
        200: ProvidersModel.DeleteOtherPayrollVariablesByOtherPayrollVariablesIdResponse200,
        400: ProvidersModel.DeleteOtherPayrollVariablesByOtherPayrollVariablesIdResponse400,
        401: ProvidersModel.DeleteOtherPayrollVariablesByOtherPayrollVariablesIdResponse401,
        403: ProvidersModel.DeleteOtherPayrollVariablesByOtherPayrollVariablesIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Other payroll variables'],
        summary: 'Delete a specific other payroll variables record',
        description:
          '__Activity name :__ DeleteOtherPayrollVariablesByOtherPayrollVariablesId\n\nDelete an existing other payroll variables record (for an employment)\n',
        operationId: 'DeleteOtherPayrollVariablesByOtherPayrollVariablesId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/paymentinformationnonsepa/:paymentInformationNonSepaId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetPaymentInformationNonSepaBypaymentInformationNonSepaIdParams,
      headers: ProvidersModel.GetPaymentInformationNonSepaBypaymentInformationNonSepaIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetPaymentInformationNonSepaBypaymentInformationNonSepaIdResponse400,
        401: ProvidersModel.GetPaymentInformationNonSepaBypaymentInformationNonSepaIdResponse401,
        403: ProvidersModel.GetPaymentInformationNonSepaBypaymentInformationNonSepaIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payment information non-SEPA'],
        summary: 'Get the details of a payment information non-SEPA',
        description:
          '__Activity name :__ GetPaymentInformationNonSepaByPaymentInformationNonSepaId\n\nGet the detail of a payment information non-SEPA record.\nFor a specific payroll component, the record indicates to which IBAN account number it should be related for the purpose of outgoing payments. \nThis includes, but is not limited to, the payment of wages for an employment.\nFor each payroll component there can only be one outgoing payment record per employment.\n',
        operationId: 'GetPaymentInformationNonSepaBypaymentInformationNonSepaId',
      },
    },
  )
  .put(
    '/providers/employers/employees/employments/paymentinformationnonsepa/:paymentInformationNonSepaId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutPaymentInformationNonSepaByPaymentInformationNonSepaIdParams,
      headers: ProvidersModel.PutPaymentInformationNonSepaByPaymentInformationNonSepaIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutPaymentInformationNonSepaByPaymentInformationNonSepaIdResponse400,
        401: ProvidersModel.PutPaymentInformationNonSepaByPaymentInformationNonSepaIdResponse401,
        403: ProvidersModel.PutPaymentInformationNonSepaByPaymentInformationNonSepaIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutPaymentInformationNonSepaByPaymentInformationNonSepaIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Payment information non-SEPA'],
        summary: 'Change the details of a payment information non-SEPA',
        description:
          "__Activity name :__ PutPaymentInformationNonSepaByPaymentInformationNonSepaId\n\nEdit an existing payment information non-SEPA record (for an employment).\nFor each unique payroll component there can only be one payment record per employment.\n\n__Metadata :__ Possible values for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the URL\n",
        operationId: 'PutPaymentInformationNonSepaByPaymentInformationNonSepaId',
      },
    },
  )
  .delete(
    '/providers/employers/employees/employments/paymentinformationnonsepa/:paymentInformationNonSepaId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeletePaymentInformationNonSepaByPaymentInformationNonSepaIdParams,
      headers: ProvidersModel.DeletePaymentInformationNonSepaByPaymentInformationNonSepaIdHeaders,
      response: {
        200: ProvidersModel.DeletePaymentInformationNonSepaByPaymentInformationNonSepaIdResponse200,
        400: ProvidersModel.DeletePaymentInformationNonSepaByPaymentInformationNonSepaIdResponse400,
        401: ProvidersModel.DeletePaymentInformationNonSepaByPaymentInformationNonSepaIdResponse401,
        403: ProvidersModel.DeletePaymentInformationNonSepaByPaymentInformationNonSepaIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payment information non-SEPA'],
        summary: 'Delete a payment information non-SEPA record',
        description:
          '__Activity name :__ DeletePaymentInformationNonSepaByPaymentInformationNonSepaId\n\nDelete a payment information non-SEPA record (for an employment)\n',
        operationId: 'DeletePaymentInformationNonSepaByPaymentInformationNonSepaId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/paymentinformationsepa/:paymentInformationSepaId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetPaymentInformationSepaBypaymentInformationSepaIdParams,
      headers: ProvidersModel.GetPaymentInformationSepaBypaymentInformationSepaIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetPaymentInformationSepaBypaymentInformationSepaIdResponse400,
        401: ProvidersModel.GetPaymentInformationSepaBypaymentInformationSepaIdResponse401,
        403: ProvidersModel.GetPaymentInformationSepaBypaymentInformationSepaIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payment information'],
        summary: 'Get the details of a payment information sepa',
        description:
          '__Activity name :__ GetPaymentInformationSepaBypaymentInformationSepaId\n\nGet the detail of a payment information SEPA record.\n \nFor a specific payroll component, the record indicates to which IBAN account number it should be related for the purpose of outgoing payments.  This includes, but is not limited to, the payment of wages for an employment. For each payroll component there can only be one outgoing payment record per employment.\n',
        operationId: 'GetPaymentInformationSepaBypaymentInformationSepaId',
      },
    },
  )
  .put(
    '/providers/employers/employees/employments/paymentinformationsepa/:paymentInformationSepaId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutPaymentInformationSepaByPaymentInformationSepaIdParams,
      headers: ProvidersModel.PutPaymentInformationSepaByPaymentInformationSepaIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutPaymentInformationSepaByPaymentInformationSepaIdResponse400,
        401: ProvidersModel.PutPaymentInformationSepaByPaymentInformationSepaIdResponse401,
        403: ProvidersModel.PutPaymentInformationSepaByPaymentInformationSepaIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutPaymentInformationSepaByPaymentInformationSepaIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Payment information'],
        summary: 'change the details of a payment information sepa',
        description:
          "__Activity name :__ PutPaymentInformationSepaByPaymentInformationSepaId\n\nEdit an existing SEPA payment-record (for an employment).\nFor each unique payroll component there can only be one payment record per employment.\nPossible values for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the URL\n",
        operationId: 'PutPaymentInformationSepaByPaymentInformationSepaId',
      },
    },
  )
  .delete(
    '/providers/employers/employees/employments/paymentinformationsepa/:paymentInformationSepaId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeletePaymentInformationSepaBypaymentInformationSepaIdParams,
      headers: ProvidersModel.DeletePaymentInformationSepaBypaymentInformationSepaIdHeaders,
      response: {
        200: ProvidersModel.DeletePaymentInformationSepaBypaymentInformationSepaIdResponse200,
        400: ProvidersModel.DeletePaymentInformationSepaBypaymentInformationSepaIdResponse400,
        401: ProvidersModel.DeletePaymentInformationSepaBypaymentInformationSepaIdResponse401,
        403: ProvidersModel.DeletePaymentInformationSepaBypaymentInformationSepaIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payment information'],
        summary: 'Delete a specific SEPA payment-record record',
        description:
          '__Activity name :__ DeletePaymentInformationSepaByPaymentInformationSepaId\n\nDelete an existing SEPA payment-record (for an employment)\n',
        operationId: 'DeletePaymentInformationSepaBypaymentInformationSepaId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/paymentinformationsepaseparatepayments/:paymentInformationSepaSeparatePaymentId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params:
        ProvidersModel.GetPaymentInformationSepaSeparatePaymentByPaymentInformationSepaSeparatePaymentIdParams,
      headers:
        ProvidersModel.GetPaymentInformationSepaSeparatePaymentByPaymentInformationSepaSeparatePaymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetPaymentInformationSepaSeparatePaymentByPaymentInformationSepaSeparatePaymentIdResponse400,
        401: ProvidersModel.GetPaymentInformationSepaSeparatePaymentByPaymentInformationSepaSeparatePaymentIdResponse401,
        403: ProvidersModel.GetPaymentInformationSepaSeparatePaymentByPaymentInformationSepaSeparatePaymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payment information separate payments'],
        summary: 'Get the details of a payment information SEPA separate payment record',
        description:
          '__Activity name :__ GetPaymentInformationSepaSeparatePaymentByPaymentInformationSepaSeparatePaymentId\n\nGet the detail of a payment information SEPA record. For a specific payroll component, the record indicates to which IBAN account number it should be related for the purpose of outgoing payments.  This includes, but is not limited to, the payment of wages for an employment.  For each payroll component there can only be one outgoing payment record per employment.\n',
        operationId:
          'GetPaymentInformationSepaSeparatePaymentByPaymentInformationSepaSeparatePaymentId',
      },
    },
  )
  .put(
    '/providers/employers/employees/employments/paymentinformationsepaseparatepayments/:paymentInformationSepaSeparatePaymentId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params:
        ProvidersModel.PutPaymentInformationSepaSeparatePaymentByPaymentInformationSepaSeparatePaymentIdParams,
      headers:
        ProvidersModel.PutPaymentInformationSepaSeparatePaymentByPaymentInformationSepaSeparatePaymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutPaymentInformationSepaSeparatePaymentByPaymentInformationSepaSeparatePaymentIdResponse400,
        401: ProvidersModel.PutPaymentInformationSepaSeparatePaymentByPaymentInformationSepaSeparatePaymentIdResponse401,
        403: ProvidersModel.PutPaymentInformationSepaSeparatePaymentByPaymentInformationSepaSeparatePaymentIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutPaymentInformationSepaSeparatePaymentByPaymentInformationSepaSeparatePaymentIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Payment information separate payments'],
        summary: 'Edit the details of a payment information separate payment record',
        description:
          '__Activity name :__ PutPaymentInformationSepaSeparatePaymentByPaymentInformationSepaSeparatePaymentId\n\nEdit an existing separate payment-record (for an employment). For each unique payroll component there can only be one payment record per employment.\n\n__Metadata :__ Not applicable for this resource.\n',
        operationId:
          'PutPaymentInformationSepaSeparatePaymentByPaymentInformationSepaSeparatePaymentId',
      },
    },
  )
  .delete(
    '/providers/employers/employees/employments/paymentinformationsepaseparatepayments/:paymentInformationSepaSeparatePaymentId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params:
        ProvidersModel.DeletePaymentInformationSepaSeparatePaymentByPaymentInformationSepaSeparatePaymentIdParams,
      headers:
        ProvidersModel.DeletePaymentInformationSepaSeparatePaymentByPaymentInformationSepaSeparatePaymentIdHeaders,
      response: {
        200: ProvidersModel.DeletePaymentInformationSepaSeparatePaymentByPaymentInformationSepaSeparatePaymentIdResponse200,
        400: ProvidersModel.DeletePaymentInformationSepaSeparatePaymentByPaymentInformationSepaSeparatePaymentIdResponse400,
        401: ProvidersModel.DeletePaymentInformationSepaSeparatePaymentByPaymentInformationSepaSeparatePaymentIdResponse401,
        403: ProvidersModel.DeletePaymentInformationSepaSeparatePaymentByPaymentInformationSepaSeparatePaymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payment information separate payments'],
        summary: 'Delete a payment information SEPA separate payment record',
        description:
          '__Activity name :__ DeletePaymentInformationSepaSeparatePaymentByPaymentInformationSepaSeparatePaymentId\n\nDelete an existing SEPA payment-record (for an employment)\n',
        operationId:
          'DeletePaymentInformationSepaSeparatePaymentByPaymentInformationSepaSeparatePaymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/payrollperioddata/:payrollperioddataId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetPayrollPeriodDataByPayrollPeriodDataIdParams,
      headers: ProvidersModel.GetPayrollPeriodDataByPayrollPeriodDataIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetPayrollPeriodDataByPayrollPeriodDataIdResponse400,
        401: ProvidersModel.GetPayrollPeriodDataByPayrollPeriodDataIdResponse401,
        403: ProvidersModel.GetPayrollPeriodDataByPayrollPeriodDataIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll period data'],
        summary: 'Details of a payroll period data',
        description:
          '__Activity name :__ GetPayrollPeriodDataByPayrollPeriodDataId <br/> <br/>         Get the details of payroll period data\n',
        operationId: 'GetPayrollPeriodDataByPayrollPeriodDataId',
      },
    },
  )
  .put(
    '/providers/employers/employees/employments/payrollperioddata/:payrollperioddataId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutPayrollPeriodDataByPayrollPeriodDataIdParams,
      headers: ProvidersModel.PutPayrollPeriodDataByPayrollPeriodDataIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutPayrollPeriodDataByPayrollPeriodDataIdResponse400,
        401: ProvidersModel.PutPayrollPeriodDataByPayrollPeriodDataIdResponse401,
        403: ProvidersModel.PutPayrollPeriodDataByPayrollPeriodDataIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutPayrollPeriodDataByPayrollPeriodDataIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll period data'],
        summary: 'Edit the details of an payroll period data',
        description:
          "__Activity name :__ PutPayrollPeriodDataByPayrollPeriodDataId <br/> <br/>         Edit the details for payroll period data <br/> <br/> __Metadata :__ <br/> Possible values for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL <br/> Possible values for fields of the type 'metadata' that are PERIOD-specific can be acquired (GET) by adding `/metadata/year/{year}/period/{periodNumber}` to the PUT URL     <br/>\n",
        operationId: 'PutPayrollPeriodDataByPayrollPeriodDataId',
      },
    },
  )
  .delete(
    '/providers/employers/employees/employments/payrollperioddata/:payrollperioddataId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeletePayrollPeriodDataByPayrollPeriodDataIdParams,
      headers: ProvidersModel.DeletePayrollPeriodDataByPayrollPeriodDataIdHeaders,
      response: {
        200: ProvidersModel.DeletePayrollPeriodDataByPayrollPeriodDataIdResponse200,
        400: ProvidersModel.DeletePayrollPeriodDataByPayrollPeriodDataIdResponse400,
        401: ProvidersModel.DeletePayrollPeriodDataByPayrollPeriodDataIdResponse401,
        403: ProvidersModel.DeletePayrollPeriodDataByPayrollPeriodDataIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll period data'],
        summary: 'Delete a specific payroll period data record',
        description:
          '__Activity name:__ DeletePayrollPeriodDataByPayrollPeriodDataId\n\nDelete a payroll period data record for the employment\n',
        operationId: 'DeletePayrollPeriodDataByPayrollPeriodDataId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/pensionbenefits/:pensionBenefitId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetPensionBenefitByPensionBenefitIdParams,
      query: ProvidersModel.GetPensionBenefitByPensionBenefitIdQuery,
      headers: ProvidersModel.GetPensionBenefitByPensionBenefitIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetPensionBenefitByPensionBenefitIdResponse400,
        401: ProvidersModel.GetPensionBenefitByPensionBenefitIdResponse401,
        403: ProvidersModel.GetPensionBenefitByPensionBenefitIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Pension benefit'],
        summary: 'Details of an pension benefit',
        description:
          '__Activity name :__ GetPensionBenefitByPensionBenefitId\n\nGet the details of a pension benefit\n',
        operationId: 'GetPensionBenefitByPensionBenefitId',
      },
    },
  )
  .put(
    '/providers/employers/employees/employments/pensionbenefits/:pensionBenefitId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutPensionBenefitByPensionBenefitIdParams,
      headers: ProvidersModel.PutPensionBenefitByPensionBenefitIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutPensionBenefitByPensionBenefitIdResponse400,
        401: ProvidersModel.PutPensionBenefitByPensionBenefitIdResponse401,
        403: ProvidersModel.PutPensionBenefitByPensionBenefitIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutPensionBenefitByPensionBenefitIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Pension benefit'],
        summary: 'Edit a pension benefit record',
        description:
          '__Activity name :__ PutPensionBenefitByPensionBenefitId\n\n__Metadata :__ No metadata\n',
        operationId: 'PutPensionBenefitByPensionBenefitId',
      },
    },
  )
  .delete(
    '/providers/employers/employees/employments/pensionbenefits/:pensionBenefitId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeletePensionBenefitByPensionBenefitIdParams,
      headers: ProvidersModel.DeletePensionBenefitByPensionBenefitIdHeaders,
      response: {
        200: ProvidersModel.DeletePensionBenefitByPensionBenefitIdResponse200,
        400: ProvidersModel.DeletePensionBenefitByPensionBenefitIdResponse400,
        401: ProvidersModel.DeletePensionBenefitByPensionBenefitIdResponse401,
        403: ProvidersModel.DeletePensionBenefitByPensionBenefitIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Pension benefit'],
        summary: 'Delete a pension benefit record',
        description:
          '__Activity name :__ DeletePensionBenefitByPensionBenefitId\n\nDelete an existing pension benefit record\n',
        operationId: 'DeletePensionBenefitByPensionBenefitId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/protectedearnings/:protectedEarningsId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetProtectedEarningsByProtectedEarningsIdParams,
      headers: ProvidersModel.GetProtectedEarningsByProtectedEarningsIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetProtectedEarningsByProtectedEarningsIdResponse400,
        401: ProvidersModel.GetProtectedEarningsByProtectedEarningsIdResponse401,
        403: ProvidersModel.GetProtectedEarningsByProtectedEarningsIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Protected earnings'],
        summary: 'Get the details of an protected earnings record',
        description:
          '__Activity name :__ GetProtectedEarningsByProtectedEarningsId\n\nGet the details of an protected earnings record\n',
        operationId: 'GetProtectedEarningsByProtectedEarningsId',
      },
    },
  )
  .put(
    '/providers/employers/employees/employments/protectedearnings/:protectedEarningsId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutProtectedEarningsByProtectedEarningsIdParams,
      headers: ProvidersModel.PutProtectedEarningsByProtectedEarningsIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutProtectedEarningsByProtectedEarningsIdResponse400,
        401: ProvidersModel.PutProtectedEarningsByProtectedEarningsIdResponse401,
        403: ProvidersModel.PutProtectedEarningsByProtectedEarningsIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutProtectedEarningsByProtectedEarningsIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Protected earnings'],
        summary: 'Edit the details of an protected earnings record',
        description:
          '__Activity name :__ PutProtectedEarningsByProtectedEarningsId\n\nUpdate the details of a single protected earnings record\n\n__Metadata :__ There is no metadata for this resource\n',
        operationId: 'PutProtectedEarningsByProtectedEarningsId',
      },
    },
  )
  .delete(
    '/providers/employers/employees/employments/protectedearnings/:protectedEarningsId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteProtectedEarningsByProtectedEarningsIdParams,
      headers: ProvidersModel.DeleteProtectedEarningsByProtectedEarningsIdHeaders,
      response: {
        200: ProvidersModel.DeleteProtectedEarningsByProtectedEarningsIdResponse200,
        400: ProvidersModel.DeleteProtectedEarningsByProtectedEarningsIdResponse400,
        401: ProvidersModel.DeleteProtectedEarningsByProtectedEarningsIdResponse401,
        403: ProvidersModel.DeleteProtectedEarningsByProtectedEarningsIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Protected earnings'],
        summary: 'Delete an protected earnings record',
        description:
          '__Activity name :__ DeleteProtectedEarningsByProtectedEarningsId\n\nDelete an existing protected earnings record\n',
        operationId: 'DeleteProtectedEarningsByProtectedEarningsId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/socialsecuritybenefits/:socialSecurityBenefitId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetSocialSecurityBenefitBySocialSecurityBenefitIdParams,
      headers: ProvidersModel.GetSocialSecurityBenefitBySocialSecurityBenefitIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetSocialSecurityBenefitBySocialSecurityBenefitIdResponse400,
        401: ProvidersModel.GetSocialSecurityBenefitBySocialSecurityBenefitIdResponse401,
        403: ProvidersModel.GetSocialSecurityBenefitBySocialSecurityBenefitIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Social security benefits'],
        summary: 'Details of a social security benefits record',
        description:
          '__Activity name:__ GetSocialSecurityBenefitBySocialSecurityBenefitId\n\nGet the details of a social security benefits record\n',
        operationId: 'GetSocialSecurityBenefitBySocialSecurityBenefitId',
      },
    },
  )
  .put(
    '/providers/employers/employees/employments/socialsecuritybenefits/:socialSecurityBenefitId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutSocialSecurityBenefitBySocialSecurityBenefitIdParams,
      headers: ProvidersModel.PutSocialSecurityBenefitBySocialSecurityBenefitIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutSocialSecurityBenefitBySocialSecurityBenefitIdResponse400,
        401: ProvidersModel.PutSocialSecurityBenefitBySocialSecurityBenefitIdResponse401,
        403: ProvidersModel.PutSocialSecurityBenefitBySocialSecurityBenefitIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutSocialSecurityBenefitBySocialSecurityBenefitIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Social security benefits'],
        summary: 'Edit the details of a social security benefits record',
        description:
          "__Activity name:__ PutSocialSecurityBenefitBySocialSecurityBenefitId\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL.\n\nEdit the details for a social security record\n",
        operationId: 'PutSocialSecurityBenefitBySocialSecurityBenefitId',
      },
    },
  )
  .delete(
    '/providers/employers/employees/employments/socialsecuritybenefits/:socialSecurityBenefitId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteSocialSecurityBenefitBySocialSecurityBenefitIdParams,
      headers: ProvidersModel.DeleteSocialSecurityBenefitBySocialSecurityBenefitIdHeaders,
      response: {
        200: ProvidersModel.DeleteSocialSecurityBenefitBySocialSecurityBenefitIdResponse200,
        400: ProvidersModel.DeleteSocialSecurityBenefitBySocialSecurityBenefitIdResponse400,
        401: ProvidersModel.DeleteSocialSecurityBenefitBySocialSecurityBenefitIdResponse401,
        403: ProvidersModel.DeleteSocialSecurityBenefitBySocialSecurityBenefitIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Social security benefits'],
        summary: 'Delete a specific social security benefits record',
        description:
          '__Activity name:__ DeleteSocialSecurityBenefitBySocialSecurityBenefitId\n\nDelete a social security record for the employment\n',
        operationId: 'DeleteSocialSecurityBenefitBySocialSecurityBenefitId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/socialsecurityconfigurations/:socialSecurityConfigurationId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetSocialSecurityConfigurationBySocialSecurityConfigurationIdParams,
      headers: ProvidersModel.GetSocialSecurityConfigurationBySocialSecurityConfigurationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetSocialSecurityConfigurationBySocialSecurityConfigurationIdResponse400,
        401: ProvidersModel.GetSocialSecurityConfigurationBySocialSecurityConfigurationIdResponse401,
        403: ProvidersModel.GetSocialSecurityConfigurationBySocialSecurityConfigurationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Social security'],
        summary: 'Details of a social security record',
        description:
          '__Activity name:__ GetSocialSecurityConfigurationBySocialSecurityConfigurationId\n\nGet the details of a social security configuration record\n',
        operationId: 'GetSocialSecurityConfigurationBySocialSecurityConfigurationId',
      },
    },
  )
  .put(
    '/providers/employers/employees/employments/socialsecurityconfigurations/:socialSecurityConfigurationId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutSocialSecurityConfigurationBySocialSecurityConfigurationIdParams,
      headers: ProvidersModel.PutSocialSecurityConfigurationBySocialSecurityConfigurationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutSocialSecurityConfigurationBySocialSecurityConfigurationIdResponse400,
        401: ProvidersModel.PutSocialSecurityConfigurationBySocialSecurityConfigurationIdResponse401,
        403: ProvidersModel.PutSocialSecurityConfigurationBySocialSecurityConfigurationIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutSocialSecurityConfigurationBySocialSecurityConfigurationIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Social security'],
        summary: 'Edit the details of a social security record',
        description:
          '__Activity name:__ PutSocialSecurityConfigurationBySocialSecurityConfigurationId\n\nEdit the details for a social security record\n',
        operationId: 'PutSocialSecurityConfigurationBySocialSecurityConfigurationId',
      },
    },
  )
  .delete(
    '/providers/employers/employees/employments/socialsecurityconfigurations/:socialSecurityConfigurationId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteSocialSecurityConfigurationBySocialSecurityConfigurationIdParams,
      headers:
        ProvidersModel.DeleteSocialSecurityConfigurationBySocialSecurityConfigurationIdHeaders,
      response: {
        200: ProvidersModel.DeleteSocialSecurityConfigurationBySocialSecurityConfigurationIdResponse200,
        400: ProvidersModel.DeleteSocialSecurityConfigurationBySocialSecurityConfigurationIdResponse400,
        401: ProvidersModel.DeleteSocialSecurityConfigurationBySocialSecurityConfigurationIdResponse401,
        403: ProvidersModel.DeleteSocialSecurityConfigurationBySocialSecurityConfigurationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Social security'],
        summary: 'Delete a specific social security record',
        description:
          '__Activity name:__ DeleteSocialSecurityConfigurationBySocialSecurityConfigurationId\n\nDelete a social security record for the employment\n',
        operationId: 'DeleteSocialSecurityConfigurationBySocialSecurityConfigurationId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/wachtgeld/:wachtegeldenId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetWachtgeldByWachtgeldIdParams,
      query: ProvidersModel.GetWachtgeldByWachtgeldIdQuery,
      headers: ProvidersModel.GetWachtgeldByWachtgeldIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetWachtgeldByWachtgeldIdResponse400,
        401: ProvidersModel.GetWachtgeldByWachtgeldIdResponse401,
        403: ProvidersModel.GetWachtgeldByWachtgeldIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Wachtgeld'],
        summary: 'Details of wachtgeld',
        description:
          '__Activity name :__ GetWachtgeldByWachtgeldId\n\nGet the details of a wachtgeld record\n',
        operationId: 'GetWachtgeldByWachtgeldId',
      },
    },
  )
  .put(
    '/providers/employers/employees/employments/wachtgeld/:wachtegeldenId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutWachtgeldByWachtgeldIdParams,
      query: ProvidersModel.PutWachtgeldByWachtgeldIdQuery,
      headers: ProvidersModel.PutWachtgeldByWachtgeldIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutWachtgeldByWachtgeldIdResponse400,
        401: ProvidersModel.PutWachtgeldByWachtgeldIdResponse401,
        403: ProvidersModel.PutWachtgeldByWachtgeldIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutWachtgeldByWachtgeldIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Wachtgeld'],
        summary: 'Edit a wachtgeld record',
        description:
          '__Activity name :__ PutWachtgeldByWachtgeldId\n\n__Metadata :__ No metadata.\n',
        operationId: 'PutWachtgeldByWachtgeldId',
      },
    },
  )
  .delete(
    '/providers/employers/employees/employments/wachtgeld/:wachtegeldenId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteWachtgeldByWachtgeldIdParams,
      query: ProvidersModel.DeleteWachtgeldByWachtgeldIdQuery,
      headers: ProvidersModel.DeleteWachtgeldByWachtgeldIdHeaders,
      response: {
        200: ProvidersModel.DeleteWachtgeldByWachtgeldIdResponse200,
        400: ProvidersModel.DeleteWachtgeldByWachtgeldIdResponse400,
        401: ProvidersModel.DeleteWachtgeldByWachtgeldIdResponse401,
        403: ProvidersModel.DeleteWachtgeldByWachtgeldIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Wachtgeld'],
        summary: 'Delete a wachtgeld record',
        description:
          '__Activity name :__ DeleteWachtgeldByWachtgeldId\n\nDelete an existing wachtgeld record\n',
        operationId: 'DeleteWachtgeldByWachtgeldId',
      },
    },
  )
  .get('/providers/employers/employees/employments/wages/:wageId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetWageByWageIdParams,
    headers: ProvidersModel.GetWageByWageIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetWageByWageIdResponse400,
      401: ProvidersModel.GetWageByWageIdResponse401,
      403: ProvidersModel.GetWageByWageIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Wage'],
      summary: 'Details of a single wage',
      description: '__Activity name :__ GetWageByWageId\n\nGet the details of a single wage\n',
      operationId: 'GetWageByWageId',
    },
  })
  .put('/providers/employers/employees/employments/wages/:wageId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PutWageByWageIdParams,
    headers: ProvidersModel.PutWageByWageIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.PutWageByWageIdResponse400,
      401: ProvidersModel.PutWageByWageIdResponse401,
      403: ProvidersModel.PutWageByWageIdResponse403,
      404: t.Void(),
      409: ProvidersModel.PutWageByWageIdResponse409,
      500: t.Void(),
    },
    detail: {
      tags: ['Wage'],
      summary: 'Edit a wage',
      description:
        "__Activity name :__ PutWageByWageId\n\nEdit the details of a wage \n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT wage URL.\n\n        \nThe possible options for `payGrade` are scoped by a `payScale`. To obtain the pay grades for a pay scale a metadata call has to be performed with the following format `../wages/metadata/payscale/{key}`. Where {key} is the key of the `payScale` (obtained via the first metadata call) for which the pay grades are to be returned.\n",
      operationId: 'PutWageByWageId',
    },
  })
  .delete('/providers/employers/employees/employments/wages/:wageId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.DeleteWageByWageIdParams,
    headers: ProvidersModel.DeleteWageByWageIdHeaders,
    response: {
      200: ProvidersModel.DeleteWageByWageIdResponse200,
      400: ProvidersModel.DeleteWageByWageIdResponse400,
      401: ProvidersModel.DeleteWageByWageIdResponse401,
      403: ProvidersModel.DeleteWageByWageIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Wage'],
      summary: 'Delete a specific wage record',
      description:
        '__Activity name :__ DeleteWageByWageId\n\nDelete a wage record for the employment\n',
      operationId: 'DeleteWageByWageId',
    },
  })
  .get(
    '/providers/employers/employees/employments/workinghours/:workinghoursId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetWorkingHoursByWorkingHoursIdParams,
      headers: ProvidersModel.GetWorkingHoursByWorkingHoursIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetWorkingHoursByWorkingHoursIdResponse400,
        401: ProvidersModel.GetWorkingHoursByWorkingHoursIdResponse401,
        403: ProvidersModel.GetWorkingHoursByWorkingHoursIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Working hours'],
        summary: 'Details of the working hours',
        description:
          '__Activity name :__  GetWorkingHoursByWorkingHoursId <br/> <br/>  Get the details of a working hours record\n',
        operationId: 'GetWorkingHoursByWorkingHoursId',
      },
    },
  )
  .put(
    '/providers/employers/employees/employments/workinghours/:workinghoursId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutWorkingHoursByWorkingHoursIdParams,
      headers: ProvidersModel.PutWorkingHoursByWorkingHoursIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutWorkingHoursByWorkingHoursIdResponse400,
        401: ProvidersModel.PutWorkingHoursByWorkingHoursIdResponse401,
        403: ProvidersModel.PutWorkingHoursByWorkingHoursIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutWorkingHoursByWorkingHoursIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Working hours'],
        summary: 'Edit the working hours',
        description:
          "__Activity name :__  PutWorkingHoursByWorkingHoursId       <br/> <br/>  Create a new working hours record for an employment<br/>  Please note that so-called chain validation exists for working hours records. In other words, the time periods of records for an employment cannot overlap with each other.<br/> A new or changed startDate affects the endDate of its preceding record.<br/>  When PUT-ing a new record, the startDate must be greater then the preceding record's startDate.\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL.\n",
        operationId: 'PutWorkingHoursByWorkingHoursId',
      },
    },
  )
  .delete(
    '/providers/employers/employees/employments/workinghours/:workinghoursId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteWorkingHoursByWorkingHoursIdParams,
      headers: ProvidersModel.DeleteWorkingHoursByWorkingHoursIdHeaders,
      response: {
        200: ProvidersModel.DeleteWorkingHoursByWorkingHoursIdResponse200,
        400: ProvidersModel.DeleteWorkingHoursByWorkingHoursIdResponse400,
        401: ProvidersModel.DeleteWorkingHoursByWorkingHoursIdResponse401,
        403: ProvidersModel.DeleteWorkingHoursByWorkingHoursIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Working hours'],
        summary: 'Delete a specific working hours record',
        description:
          '__Activity name :__ DeleteWorkingHoursByWorkingHoursId <br/> <br/>        Delete an existing working hours record (for an employment)\n',
        operationId: 'DeleteWorkingHoursByWorkingHoursId',
      },
    },
  )
  .get('/providers/employers/employees/employments/:employmentId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetEmploymentByEmploymentIdParams,
    headers: ProvidersModel.GetEmploymentByEmploymentIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetEmploymentByEmploymentIdResponse400,
      401: ProvidersModel.GetEmploymentByEmploymentIdResponse401,
      403: ProvidersModel.GetEmploymentByEmploymentIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employment'],
      summary: 'Details of an employment',
      description:
        '__Activity name :__ GetEmploymentByEmploymentId\n\nGet the details for an employment\n',
      operationId: 'GetEmploymentByEmploymentId',
    },
  })
  .put('/providers/employers/employees/employments/:employmentId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PutEmploymentByEmploymentIdParams,
    headers: ProvidersModel.PutEmploymentByEmploymentIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.PutEmploymentByEmploymentIdResponse400,
      401: ProvidersModel.PutEmploymentByEmploymentIdResponse401,
      403: ProvidersModel.PutEmploymentByEmploymentIdResponse403,
      404: t.Void(),
      409: ProvidersModel.PutEmploymentByEmploymentIdResponse409,
      500: t.Void(),
    },
    detail: {
      tags: ['Employment'],
      summary: 'Edit the details of an employment',
      description:
        "__Activity name :__ PutEmploymentByEmploymentId\n\nEdit the details of an employment\n\nPossible values for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the URL\n",
      operationId: 'PutEmploymentByEmploymentId',
    },
  })
  .patch('/providers/employers/employees/employments/:employmentId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PatchTypeOfEmploymentCategoryTypeFieldsByEmploymentIdParams,
    headers: ProvidersModel.PatchTypeOfEmploymentCategoryTypeFieldsByEmploymentIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.PatchTypeOfEmploymentCategoryTypeFieldsByEmploymentIdResponse400,
      401: ProvidersModel.PatchTypeOfEmploymentCategoryTypeFieldsByEmploymentIdResponse401,
      403: ProvidersModel.PatchTypeOfEmploymentCategoryTypeFieldsByEmploymentIdResponse403,
      404: t.Void(),
      409: ProvidersModel.PatchTypeOfEmploymentCategoryTypeFieldsByEmploymentIdResponse409,
      500: t.Void(),
    },
    detail: {
      tags: ['Employment'],
      summary: 'Edit the type of an employment',
      description:
        "__Activity name :__ PatchTypeOfEmploymentCategoryTypeFieldsByEmploymentId\n\nEdit a small subset of fields of an employment. \n\nPossible values for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the URL\n",
      operationId: 'PatchTypeOfEmploymentCategoryTypeFieldsByEmploymentId',
    },
  })
  .get(
    '/providers/employers/employees/employments/:employmentId/abpfunds',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetAbpFundsByEmploymentIdParams,
      query: ProvidersModel.GetAbpFundsByEmploymentIdQuery,
      headers: ProvidersModel.GetAbpFundsByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetAbpFundsByEmploymentIdResponse400,
        401: ProvidersModel.GetAbpFundsByEmploymentIdResponse401,
        403: ProvidersModel.GetAbpFundsByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Abp funds'],
        summary: 'List of abp funds the employment partakes in',
        description:
          '__Activity name :__ GetAbpFundsByEmploymentId\n\nGet a list of the abp funds the employment partakes in.\n',
        operationId: 'GetAbpFundsByEmploymentId',
      },
    },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/abpfunds',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostAbpFundByEmploymentIdParams,
      headers: ProvidersModel.PostAbpFundByEmploymentIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostAbpFundByEmploymentIdResponse400,
        401: ProvidersModel.PostAbpFundByEmploymentIdResponse401,
        403: ProvidersModel.PostAbpFundByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Abp funds'],
        summary: 'Activate an abp fund for an employment',
        description:
          '__Activity name :__ PostAbpFundByEmploymentId\n\n__Metadata :__ Possible options for fields of the type "metadata" can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults" to the POST URL.\n\nActivate an abp fund for an employment',
        operationId: 'PostAbpFundByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/attachmentsofearnings',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetAttachmentOfEarningsByEmploymentIdParams,
      query: ProvidersModel.GetAttachmentOfEarningsByEmploymentIdQuery,
      headers: ProvidersModel.GetAttachmentOfEarningsByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetAttachmentOfEarningsByEmploymentIdResponse400,
        401: ProvidersModel.GetAttachmentOfEarningsByEmploymentIdResponse401,
        403: ProvidersModel.GetAttachmentOfEarningsByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Attachment of earnings'],
        summary: 'Get a list of attachment of earnings records',
        description:
          '__Activity name :__ GetAttachmentOfEarningsByEmploymentId\n\nGet a list of attachment of earnings records\n',
        operationId: 'GetAttachmentOfEarningsByEmploymentId',
      },
    },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/attachmentsofearnings',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostAttachmentOfEarningsByEmploymentIdParams,
      headers: ProvidersModel.PostAttachmentOfEarningsByEmploymentIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostAttachmentOfEarningsByEmploymentIdResponse400,
        401: ProvidersModel.PostAttachmentOfEarningsByEmploymentIdResponse401,
        403: ProvidersModel.PostAttachmentOfEarningsByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Attachment of earnings'],
        summary: 'Create a new attachment of earnings record',
        description:
          "__Activity name :__ PostAttachmentOfEarningsByEmploymentId\n\nCreate a new attachment of earnings record for an employment.\n\n__Metadata :__ Possible values for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the URL\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
        operationId: 'PostAttachmentOfEarningsByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/basesforcalculation',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetBasesForCalculationByEmploymentIdParams,
      query: ProvidersModel.GetBasesForCalculationByEmploymentIdQuery,
      headers: ProvidersModel.GetBasesForCalculationByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetBasesForCalculationByEmploymentIdResponse400,
        401: ProvidersModel.GetBasesForCalculationByEmploymentIdResponse401,
        403: ProvidersModel.GetBasesForCalculationByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Base for calculation'],
        summary: 'List of bases for employment fund calculations.',
        description:
          '__Activity name :__ GetBasesForCalculationByEmploymentId\n\nGet a list of the bases (money) that are used as the base for certain calculations.\n',
        operationId: 'GetBasesForCalculationByEmploymentId',
      },
    },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/basesforcalculation',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostBaseFundCalculationByEmploymentIdParams,
      headers: ProvidersModel.PostBaseFundCalculationByEmploymentIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostBaseFundCalculationByEmploymentIdResponse400,
        401: ProvidersModel.PostBaseFundCalculationByEmploymentIdResponse401,
        403: ProvidersModel.PostBaseFundCalculationByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Base for calculation'],
        summary: 'Add a base for calculation',
        description:
          "__Activity name :__ PostBaseForCalculationByEmploymentId\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults` to the POST URL.\n\nAdd a base for calculation record.\n",
        operationId: 'PostBaseFundCalculationByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/basesforemploymentfundcalculation',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetBasesForEmploymentFundCalculationByEmploymentIdParams,
      query: ProvidersModel.GetBasesForEmploymentFundCalculationByEmploymentIdQuery,
      headers: ProvidersModel.GetBasesForEmploymentFundCalculationByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetBasesForEmploymentFundCalculationByEmploymentIdResponse400,
        401: ProvidersModel.GetBasesForEmploymentFundCalculationByEmploymentIdResponse401,
        403: ProvidersModel.GetBasesForEmploymentFundCalculationByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Base for employment fund calculation'],
        summary: 'List of bases for employment fund calculations.',
        description:
          '__Activity name :__ GetBasesForEmploymentFundCalculationByEmploymentId\n\nGet a list of the bases (money) that are used in employment fund calculations.\n',
        operationId: 'GetBasesForEmploymentFundCalculationByEmploymentId',
      },
    },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/basesforemploymentfundcalculation',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostBaseForEmploymentFundCalculationByEmploymentIdParams,
      headers: ProvidersModel.PostBaseForEmploymentFundCalculationByEmploymentIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostBaseForEmploymentFundCalculationByEmploymentIdResponse400,
        401: ProvidersModel.PostBaseForEmploymentFundCalculationByEmploymentIdResponse401,
        403: ProvidersModel.PostBaseForEmploymentFundCalculationByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Base for employment fund calculation'],
        summary: 'Add a base for employment fund calculation',
        description:
          '__Activity name :__ PostBaseForEmploymentFundCalculationByEmploymentId\n\n__Metadata :__ Possible options for fields of the type "metadata" can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults" to the POST URL.\n\nAdd a base for employment fund calculation.\n',
        operationId: 'PostBaseForEmploymentFundCalculationByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/benefitsInKind',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetBenefitsInKindByEmploymentIdParams,
      query: ProvidersModel.GetBenefitsInKindByEmploymentIdQuery,
      headers: ProvidersModel.GetBenefitsInKindByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetBenefitsInKindByEmploymentIdResponse400,
        401: ProvidersModel.GetBenefitsInKindByEmploymentIdResponse401,
        403: ProvidersModel.GetBenefitsInKindByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Benefit in kind'],
        summary: 'List Benefits in kind',
        description:
          '__Activity name:__ GetBenefitsInKindByEmploymentId\nGet a list of the Benefits in kind of the employment.\n',
        operationId: 'GetBenefitsInKindByEmploymentId',
      },
    },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/benefitsInKind',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostBenefitInKindByEmploymentIdParams,
      headers: ProvidersModel.PostBenefitInKindByEmploymentIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostBenefitInKindByEmploymentIdResponse400,
        401: ProvidersModel.PostBenefitInKindByEmploymentIdResponse401,
        403: ProvidersModel.PostBenefitInKindByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Benefit in kind'],
        summary: 'Add a Benefit in kind for an employment',
        description:
          "__Activity name :__ PostBenefitInKindByEmploymentId\n\n__Metadata:__ Possible options for fields of the type 'metadata' can be acquired(GET)by adding `/metadata` to the POST URL.\n\n__Defaults:__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
        operationId: 'PostBenefitInKindByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/benefitsanddeductions',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetBenefitsAndDeductionsByEmploymentIdParams,
      query: ProvidersModel.GetBenefitsAndDeductionsByEmploymentIdQuery,
      headers: ProvidersModel.GetBenefitsAndDeductionsByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetBenefitsAndDeductionsByEmploymentIdResponse400,
        401: ProvidersModel.GetBenefitsAndDeductionsByEmploymentIdResponse401,
        403: ProvidersModel.GetBenefitsAndDeductionsByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Benefits and deductions'],
        summary: 'list of benefits and deductions',
        description:
          '__Activity name :__ GetBenefitsAndDeductionsByEmploymentId\n\nGet a list of benefits and deductions for the employment\n',
        operationId: 'GetBenefitsAndDeductionsByEmploymentId',
      },
    },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/benefitsanddeductions',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostbenefitsAndDeductionsByEmploymentIdParams,
      headers: ProvidersModel.PostbenefitsAndDeductionsByEmploymentIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostbenefitsAndDeductionsByEmploymentIdResponse400,
        401: ProvidersModel.PostbenefitsAndDeductionsByEmploymentIdResponse401,
        403: ProvidersModel.PostbenefitsAndDeductionsByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Benefits and deductions'],
        summary: 'Add a benefit or deduction record for the employment',
        description:
          "__Activity name :__ PostBenefitsAndDeductionsByEmploymentId\n\nAdd a benefit or deduction for the employment\n\n__Metadata :__  Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults` to the POST URL.\n",
        operationId: 'PostbenefitsAndDeductionsByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/companycars',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetCompanyCarsByEmploymentIdParams,
      query: ProvidersModel.GetCompanyCarsByEmploymentIdQuery,
      headers: ProvidersModel.GetCompanyCarsByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetCompanyCarsByEmploymentIdResponse400,
        401: ProvidersModel.GetCompanyCarsByEmploymentIdResponse401,
        403: ProvidersModel.GetCompanyCarsByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Company car'],
        summary: 'List of  company cars for an employment',
        description:
          '__Activity name:__ GetCompanyCarsByEmploymentId\n    \n\nGet the list of company cars for an employment. \n\nPlease note this resource is related for the registration of the company car for HRM purposes. This resource is NOT related to the registration of the fiscal company car(s) which is used in salary calculations.\n',
        operationId: 'GetCompanyCarsByEmploymentId',
      },
    },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/companycars',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostCompanyCarByEmploymentIdParams,
      headers: ProvidersModel.PostCompanyCarByEmploymentIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostCompanyCarByEmploymentIdResponse400,
        401: ProvidersModel.PostCompanyCarByEmploymentIdResponse401,
        403: ProvidersModel.PostCompanyCarByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Company car'],
        summary: 'Create a company car record for an employment',
        description:
          "__Activity name:__ PostCompanyCarByEmploymentId\n    \n\nCreate a company car record for an employment.\n\nPlease note this resource is related for the registration of the company car for HRM purposes. This resource is NOT related to the registration of the fiscal company car(s) which is used in salary calculations.\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ There are no defaults available.\n",
        operationId: 'PostCompanyCarByEmploymentId',
      },
    },
  )
  .patch(
    '/providers/employers/employees/employments/:employmentId/correctstartdate',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PatchCorrectStartDateByEmploymentIdParams,
      headers: ProvidersModel.PatchCorrectStartDateByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PatchCorrectStartDateByEmploymentIdResponse400,
        401: ProvidersModel.PatchCorrectStartDateByEmploymentIdResponse401,
        403: ProvidersModel.PatchCorrectStartDateByEmploymentIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PatchCorrectStartDateByEmploymentIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Employment'],
        summary: 'Correct the start (employment) date for an employment.',
        description:
          '__Activity name :__ PatchCorrectStartDateByEmploymentId\n\nEdit the starting date (i.e. the official first day of a contract) of an employment. Please note that changing the starting data for an employment affects multiple entities in Loket (e.g. wage-records etc). \n\n\n * With a correction of the starting date, you are responsible for the associated notifications. \n',
        operationId: 'PatchCorrectStartDateByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/costperhour',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetCostPerHourByEmploymentIdParams,
      query: ProvidersModel.GetCostPerHourByEmploymentIdQuery,
      headers: ProvidersModel.GetCostPerHourByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetCostPerHourByEmploymentIdResponse400,
        401: ProvidersModel.GetCostPerHourByEmploymentIdResponse401,
        403: ProvidersModel.GetCostPerHourByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Cost per hour'],
        summary: 'List of costs per hour for an employment',
        description:
          '__Activity name:__ GetCostPerHourByEmploymentId\n    \n\nGet the list of costs per hour for an employment\n',
        operationId: 'GetCostPerHourByEmploymentId',
      },
    },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/costperhour',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostCostPerHourByEmploymentIdParams,
      headers: ProvidersModel.PostCostPerHourByEmploymentIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostCostPerHourByEmploymentIdResponse400,
        401: ProvidersModel.PostCostPerHourByEmploymentIdResponse401,
        403: ProvidersModel.PostCostPerHourByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Cost per hour'],
        summary: 'Add a cost per hour for an employment',
        description:
          "__Activity name :__ PostCostPerHourByEmploymentId\n\n__Metadata:__ Possible options for fields of the type 'metadata' can be acquired(GET)by adding `/metadata` to the POST URL.\n\n__Defaults:__ Defaults can be acquired(GET)by adding `/defaults` to the POST URL.\n",
        operationId: 'PostCostPerHourByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/customfields',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetEmploymentCustomFieldssByEmploymentIdParams,
      query: ProvidersModel.GetEmploymentCustomFieldssByEmploymentIdQuery,
      headers: ProvidersModel.GetEmploymentCustomFieldssByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetEmploymentCustomFieldssByEmploymentIdResponse400,
        401: ProvidersModel.GetEmploymentCustomFieldssByEmploymentIdResponse401,
        403: ProvidersModel.GetEmploymentCustomFieldssByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Employment custom field'],
        summary: 'List employment custom fields for an employment',
        description:
          '__Activity name :__ GetEmploymentCustomFieldsByEmploymentId\n\nGet a list of the custom fields for an employment.\n\n__Note:__ custom fields are user defined at the employer level.\n',
        operationId: 'GetEmploymentCustomFieldssByEmploymentId',
      },
    },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/customfields',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostEmploymentCustomFieldByEmploymentIdParams,
      headers: ProvidersModel.PostEmploymentCustomFieldByEmploymentIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostEmploymentCustomFieldByEmploymentIdResponse400,
        401: ProvidersModel.PostEmploymentCustomFieldByEmploymentIdResponse401,
        403: ProvidersModel.PostEmploymentCustomFieldByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Employment custom field'],
        summary: 'Add an employment custom field for an employment',
        description:
          "__Activity name :__ PostEmploymentCustomFieldByEmploymentId\n\n__Metadata:__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n",
        operationId: 'PostEmploymentCustomFieldByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/customnotifications',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetCustomNotificationsByEmploymentIdParams,
      query: ProvidersModel.GetCustomNotificationsByEmploymentIdQuery,
      headers: ProvidersModel.GetCustomNotificationsByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetCustomNotificationsByEmploymentIdResponse400,
        401: ProvidersModel.GetCustomNotificationsByEmploymentIdResponse401,
        403: ProvidersModel.GetCustomNotificationsByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Custom notification'],
        summary: 'List custom notification',
        description:
          '__Activity name :__ GetCustomNotificationsByEmploymentId\nGet a list of the custom notifications of the employment.\n__Note:__ custom notifications are user defined for a specific employment.\n',
        operationId: 'GetCustomNotificationsByEmploymentId',
      },
    },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/customnotifications',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostCustomNotificationByEmploymentIdParams,
      headers: ProvidersModel.PostCustomNotificationByEmploymentIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostCustomNotificationByEmploymentIdResponse400,
        401: ProvidersModel.PostCustomNotificationByEmploymentIdResponse401,
        403: ProvidersModel.PostCustomNotificationByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Custom notification'],
        summary: 'Add a custom notification for an employment',
        description:
          "__Activity name :__ PostCustomNotificationByEmploymentId\n\n__Metadata:__ Possible options for fields of the type 'metadata' can be acquired(GET)by adding `/metadata` to the POST URL.\n\n__Defaults:__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
        operationId: 'PostCustomNotificationByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/declarations',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetDeclarationsByEmploymentIdParams,
      query: ProvidersModel.GetDeclarationsByEmploymentIdQuery,
      headers: ProvidersModel.GetDeclarationsByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetDeclarationsByEmploymentIdResponse400,
        401: ProvidersModel.GetDeclarationsByEmploymentIdResponse401,
        403: ProvidersModel.GetDeclarationsByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Declarations'],
        summary: 'List of declarations for an employment',
        description:
          '__Activity name :__ GetDeclarationsByEmploymentId\n\nReturns a list of declarations for the employments of the employer\n',
        operationId: 'GetDeclarationsByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/deviatingawfcontributions',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetDeviatingAwfContributionByEmploymentIdParams,
      query: ProvidersModel.GetDeviatingAwfContributionByEmploymentIdQuery,
      headers: ProvidersModel.GetDeviatingAwfContributionByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetDeviatingAwfContributionByEmploymentIdResponse400,
        401: ProvidersModel.GetDeviatingAwfContributionByEmploymentIdResponse401,
        403: ProvidersModel.GetDeviatingAwfContributionByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Deviating AWF Contribution'],
        summary: 'List of Deviating AWF contributions records for an employment',
        description:
          '__Activity name:__ GetDeviatingAwfContributionsByEmploymentId\nGet the list of Deviating AWF contributions records for an employment\n',
        operationId: 'GetDeviatingAwfContributionByEmploymentId',
      },
    },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/deviatingawfcontributions',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostDeviatingAwfContributionByEmploymentIdParams,
      headers: ProvidersModel.PostDeviatingAwfContributionByEmploymentIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostDeviatingAwfContributionByEmploymentIdResponse400,
        401: ProvidersModel.PostDeviatingAwfContributionByEmploymentIdResponse401,
        403: ProvidersModel.PostDeviatingAwfContributionByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Deviating AWF Contribution'],
        summary: 'Create a Deviating AWF contributions record for an employment',
        description:
          "__Activity name:__ PostDeviatingAwfContributionByEmploymentId\nCreate a Deviating AWF contributions record for an employment\n\n__Metadata:__ Possible options for fields of the type 'metadata' can be acquired(GET)by adding `/metadata` to the POST URL.\n\n__Defaults:__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
        operationId: 'PostDeviatingAwfContributionByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/deviatinghourlywages',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetDeviatingHourlyWagesByEmploymentIdParams,
      query: ProvidersModel.GetDeviatingHourlyWagesByEmploymentIdQuery,
      headers: ProvidersModel.GetDeviatingHourlyWagesByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetDeviatingHourlyWagesByEmploymentIdResponse400,
        401: ProvidersModel.GetDeviatingHourlyWagesByEmploymentIdResponse401,
        403: ProvidersModel.GetDeviatingHourlyWagesByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Deviating hourly wage'],
        summary: 'List deviating hourly wage',
        description:
          '__Activity name :__ GetDeviatingHourlyWagesByEmploymentId\n\nGet a list of the deviating hourly wages of the employment.\n\n__Note:__ Loket.nl has different ways to register deviating hourly wage. \n',
        operationId: 'GetDeviatingHourlyWagesByEmploymentId',
      },
    },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/deviatinghourlywages',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostDeviatingHourlyWageByEmploymentIdParams,
      headers: ProvidersModel.PostDeviatingHourlyWageByEmploymentIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostDeviatingHourlyWageByEmploymentIdResponse400,
        401: ProvidersModel.PostDeviatingHourlyWageByEmploymentIdResponse401,
        403: ProvidersModel.PostDeviatingHourlyWageByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Deviating hourly wage'],
        summary: 'Add a deviating hourly wage for an employment',
        description:
          "__Activity name :__ PostDeviatingHourlyWageByEmploymentId __Metadata:__ Possible options for fields of the type 'metadata' can be acquired(GET)by adding `/metadata` to the POST URL. __Defaults:__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
        operationId: 'PostDeviatingHourlyWageByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/documents',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetDocumentsByEmploymentIdParams,
      query: ProvidersModel.GetDocumentsByEmploymentIdQuery,
      headers: ProvidersModel.GetDocumentsByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetDocumentsByEmploymentIdResponse400,
        401: ProvidersModel.GetDocumentsByEmploymentIdResponse401,
        403: ProvidersModel.GetDocumentsByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Employment dossier'],
        summary: 'Get a list of employment dossier documents',
        description:
          "__Activity name :__ GetDocumentsByEmploymentId\n\nGet a list of documents within the employee's employment dossier (werknemerdossier). Via Qwoater.\n",
        operationId: 'GetDocumentsByEmploymentId',
      },
    },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/documents',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostDocumentByEmploymentIdParams,
      headers: ProvidersModel.PostDocumentByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PostDocumentByEmploymentIdResponse400,
        401: ProvidersModel.PostDocumentByEmploymentIdResponse401,
        403: ProvidersModel.PostDocumentByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Employment dossier'],
        summary: 'Upload a document to the employment dossier',
        description:
          "__Activity name :__ PostDocumentByEmploymentId\n\n__Metadata:__ Possible options for fields of the type 'metadata' can be acquired(GET)by adding `/metadata` to the POST URL.\n\nUpload a document within the employee's employment dossier (werknemerdossier). Via Qwoater.\n",
        operationId: 'PostDocumentByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/documents/:documentId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetDocumentByEmploymentIdAndDocumentIdParams,
      headers: ProvidersModel.GetDocumentByEmploymentIdAndDocumentIdHeaders,
      response: {
        200: t.Void(),
        400: t.Void(),
        401: ProvidersModel.GetDocumentByEmploymentIdAndDocumentIdResponse401,
        403: ProvidersModel.GetDocumentByEmploymentIdAndDocumentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Employment dossier'],
        summary: 'Download employment dossier document',
        description:
          '__Activity name :__ GetDocumentByEmploymentIdAndDocumentId\n\nDownload the file of a given employment dossier entry. Via Qwoater.\n',
        operationId: 'GetDocumentByEmploymentIdAndDocumentId',
      },
    },
  )
  .put(
    '/providers/employers/employees/employments/:employmentId/documents/:documentId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutDocumentByEmploymentIdAndDocumentIdParams,
      headers: ProvidersModel.PutDocumentByEmploymentIdAndDocumentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutDocumentByEmploymentIdAndDocumentIdResponse400,
        401: ProvidersModel.PutDocumentByEmploymentIdAndDocumentIdResponse401,
        403: ProvidersModel.PutDocumentByEmploymentIdAndDocumentIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutDocumentByEmploymentIdAndDocumentIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Employment dossier'],
        summary: 'Edit the details of an employment dossier document',
        description:
          '__Activity name:__ PutDocumentByEmploymentIdAndDocumentId\n\nEdit the details for a document in the employment dossier\n',
        operationId: 'PutDocumentByEmploymentIdAndDocumentId',
      },
    },
  )
  .delete(
    '/providers/employers/employees/employments/:employmentId/documents/:documentId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteDocumentByEmploymentIdAndDocumentIdParams,
      headers: ProvidersModel.DeleteDocumentByEmploymentIdAndDocumentIdHeaders,
      response: {
        200: ProvidersModel.DeleteDocumentByEmploymentIdAndDocumentIdResponse200,
        400: ProvidersModel.DeleteDocumentByEmploymentIdAndDocumentIdResponse400,
        401: ProvidersModel.DeleteDocumentByEmploymentIdAndDocumentIdResponse401,
        403: ProvidersModel.DeleteDocumentByEmploymentIdAndDocumentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Employment dossier'],
        summary: 'Delete a document in the employment dossier',
        description:
          '__Activity name:__ DeleteDocumentByEmploymentIdAndDocumentId\n\nDelete a document in the employment dossier\n',
        operationId: 'DeleteDocumentByEmploymentIdAndDocumentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/documents/:documentId/audittrail',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetAuditTrailByEmploymentIdAndDocumentIdParams,
      query: ProvidersModel.GetAuditTrailByEmploymentIdAndDocumentIdQuery,
      headers: ProvidersModel.GetAuditTrailByEmploymentIdAndDocumentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetAuditTrailByEmploymentIdAndDocumentIdResponse400,
        401: ProvidersModel.GetAuditTrailByEmploymentIdAndDocumentIdResponse401,
        403: ProvidersModel.GetAuditTrailByEmploymentIdAndDocumentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Employment dossier'],
        summary: 'Get audittrail for the document in the employment dossier',
        description:
          '__Activity name :__ GetAuditTrailByEmploymentIdAndDocumentId\n\nGet audittrail for the document in the employment dossier.\n',
        operationId: 'GetAuditTrailByEmploymentIdAndDocumentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/documents/:documentId/signature',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetSignatureByEmploymentIdAndDocumentIdParams,
      headers: ProvidersModel.GetSignatureByEmploymentIdAndDocumentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetSignatureByEmploymentIdAndDocumentIdResponse400,
        401: ProvidersModel.GetSignatureByEmploymentIdAndDocumentIdResponse401,
        403: ProvidersModel.GetSignatureByEmploymentIdAndDocumentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Sign document'],
        summary: 'Signature details - Employment',
        description:
          '__Activity name :__ GetSignatureByEmploymentIdAndDocumentId\n\n__Metadata:__ No metadata available.\n\nRetrieve the status of the signing.\n',
        operationId: 'GetSignatureByEmploymentIdAndDocumentId',
      },
    },
  )
  .delete(
    '/providers/employers/employees/employments/:employmentId/documents/:documentId/signature',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteSignatureByEmploymentIdAndDocumentIdParams,
      headers: ProvidersModel.DeleteSignatureByEmploymentIdAndDocumentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.DeleteSignatureByEmploymentIdAndDocumentIdResponse400,
        401: ProvidersModel.DeleteSignatureByEmploymentIdAndDocumentIdResponse401,
        403: ProvidersModel.DeleteSignatureByEmploymentIdAndDocumentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Sign document'],
        summary: 'Delete signature - Employment',
        description:
          '__Activity name :__ DeleteSignatureByEmploymentIdAndDocumentId\n\n__Metadata:__ No metadata available.\n\nDelete the proces to sign a document for an employment.\n',
        operationId: 'DeleteSignatureByEmploymentIdAndDocumentId',
      },
    },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/documents/:documentId/signature/initiate',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostInitiateSignatureByEmploymentIdAndDocumentIdParams,
      headers: ProvidersModel.PostInitiateSignatureByEmploymentIdAndDocumentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PostInitiateSignatureByEmploymentIdAndDocumentIdResponse400,
        401: ProvidersModel.PostInitiateSignatureByEmploymentIdAndDocumentIdResponse401,
        403: ProvidersModel.PostInitiateSignatureByEmploymentIdAndDocumentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Sign document'],
        summary: 'Initiate signature - Employment',
        description:
          '__Activity name :__ PostInitiateSignatureByEmploymentIdAndDocumentId\n\n__Metadata:__ No metadata available. Defaults are available by adding /defaults to the path.\n\nInitiate the proces to sign a document for an employment by one or more signers.\n',
        operationId: 'PostInitiateSignatureByEmploymentIdAndDocumentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/documents/:documentId/signature/report',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetSignatureReportByEmploymentIdAndDocumentIdParams,
      headers: ProvidersModel.GetSignatureReportByEmploymentIdAndDocumentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetSignatureReportByEmploymentIdAndDocumentIdResponse400,
        401: ProvidersModel.GetSignatureReportByEmploymentIdAndDocumentIdResponse401,
        403: ProvidersModel.GetSignatureReportByEmploymentIdAndDocumentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Sign document'],
        summary: 'Retrieve the report of the signing - Employment',
        description:
          '__Activity name :__ GetSignatureReportByEmploymentIdAndDocumentId\n\n__Metadata:__ No metadata available.\n\nReport of the signature.\n',
        operationId: 'GetSignatureReportByEmploymentIdAndDocumentId',
      },
    },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/documenttemplates/:documentId/generatedocument',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostGenerateDocumentByEmploymentIdAndDocumentIdParams,
      headers: ProvidersModel.PostGenerateDocumentByEmploymentIdAndDocumentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PostGenerateDocumentByEmploymentIdAndDocumentIdResponse400,
        401: ProvidersModel.PostGenerateDocumentByEmploymentIdAndDocumentIdResponse401,
        403: ProvidersModel.PostGenerateDocumentByEmploymentIdAndDocumentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Generate document'],
        summary: 'Generate a document for an employment',
        description:
          '__Activity name :__ PostGenerateDocumentByEmploymentIdAndDocumentId\n\n__Metadata:__ Available templates can be acquired(GET) at Employer level(/v2/providers/employers/{employerId}/documenttemplates/generatedocument/metadata).\n\nGenerate a document for an employment and store it in the employment dossier. Via Qwoater.\n',
        operationId: 'PostGenerateDocumentByEmploymentIdAndDocumentId',
      },
    },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/documenttemplates/:documentId/generatedocument/preview',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostGenerateDocumentPreviewByEmploymentIdAndDocumentIdParams,
      headers: ProvidersModel.PostGenerateDocumentPreviewByEmploymentIdAndDocumentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PostGenerateDocumentPreviewByEmploymentIdAndDocumentIdResponse400,
        401: ProvidersModel.PostGenerateDocumentPreviewByEmploymentIdAndDocumentIdResponse401,
        403: ProvidersModel.PostGenerateDocumentPreviewByEmploymentIdAndDocumentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Generate document'],
        summary: 'Generate a document for an employment - preview',
        description:
          '__Activity name :__ PostGenerateDocumentPreviewByEmploymentIdAndDocumentId\n\n__Metadata:__ Available templates can be acquired(GET) at Employer level(/v2/providers/employers/{employerId}/documenttemplates/generatedocument/metadata).\n\nGenerate a document for an employment and receive a preview. Via Qwoater.\n',
        operationId: 'PostGenerateDocumentPreviewByEmploymentIdAndDocumentId',
      },
    },
  )
  .patch(
    '/providers/employers/employees/employments/:employmentId/employeeprofile',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PatchEmployeeProfileByEmploymentIdParams,
      headers: ProvidersModel.PatchEmployeeProfileByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PatchEmployeeProfileByEmploymentIdResponse400,
        401: ProvidersModel.PatchEmployeeProfileByEmploymentIdResponse401,
        403: ProvidersModel.PatchEmployeeProfileByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Activate employee profile'],
        summary: 'Activate employee profile for the employment',
        description:
          "__Activity name :__ PatchEmployeeProfileByEmploymentId\n\nCreate Fondsen, Grondslagen and toeslagen based on the employment's employeeProfile.\n",
        operationId: 'PatchEmployeeProfileByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/employmentfunds',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetEmploymentFundsByEmploymentIdParams,
      query: ProvidersModel.GetEmploymentFundsByEmploymentIdQuery,
      headers: ProvidersModel.GetEmploymentFundsByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetEmploymentFundsByEmploymentIdResponse400,
        401: ProvidersModel.GetEmploymentFundsByEmploymentIdResponse401,
        403: ProvidersModel.GetEmploymentFundsByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Employment funds'],
        summary: 'List of funds the employment partakes in',
        description:
          '__Activity name :__ GetEmploymentFundsByEmploymentId\n\nGet a list of the funds the employment partakes in.\n',
        operationId: 'GetEmploymentFundsByEmploymentId',
      },
    },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/employmentfunds',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostEmploymentFundByEmploymentIdParams,
      headers: ProvidersModel.PostEmploymentFundByEmploymentIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostEmploymentFundByEmploymentIdResponse400,
        401: ProvidersModel.PostEmploymentFundByEmploymentIdResponse401,
        403: ProvidersModel.PostEmploymentFundByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Employment funds'],
        summary: 'Activate a fund for an employment',
        description:
          '__Activity name :__ PostEmploymentFundByEmploymentId\n\n__Metadata :__ Possible options for fields of the type "metadata" can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults" to the POST URL.\n\nActivate a fund for an employment',
        operationId: 'PostEmploymentFundByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/fiscalcompanycars',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetFiscalCompanyCarsByEmploymentIdParams,
      query: ProvidersModel.GetFiscalCompanyCarsByEmploymentIdQuery,
      headers: ProvidersModel.GetFiscalCompanyCarsByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetFiscalCompanyCarsByEmploymentIdResponse400,
        401: ProvidersModel.GetFiscalCompanyCarsByEmploymentIdResponse401,
        403: ProvidersModel.GetFiscalCompanyCarsByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Fiscal company car'],
        summary: 'List of fiscal company cars for an employment',
        description:
          "__Activity name:__ GetFiscalCompanyCarsByEmploymentId\n    \n\nGet the list of fiscal company cars for an employment. \n\nPlease note this resource is related for the registration of the company car for tax purposes. This is NOT directly related to the registration of the company car(s) related to the HRM-module 'Verstrekking'\n",
        operationId: 'GetFiscalCompanyCarsByEmploymentId',
      },
    },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/fiscalcompanycars',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostFiscalCompanyCarByEmploymentIdParams,
      headers: ProvidersModel.PostFiscalCompanyCarByEmploymentIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostFiscalCompanyCarByEmploymentIdResponse400,
        401: ProvidersModel.PostFiscalCompanyCarByEmploymentIdResponse401,
        403: ProvidersModel.PostFiscalCompanyCarByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Fiscal company car'],
        summary: 'Create a fiscal company car record for an employment',
        description:
          "__Activity name:__ PostFiscalCompanyCarByEmploymentId\n    \n\nCreate a fiscal company cars record for an employment.\n\nPlease note this resource is related for the registration of the company car for tax purposes and will be included in the salary calculations.  This is NOT directly related to the registration of the company car(s) related to the HRM-module Verstrekking\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
        operationId: 'PostFiscalCompanyCarByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/fiscalproperties',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetFiscalPropertiesByEmploymentIdParams,
      query: ProvidersModel.GetFiscalPropertiesByEmploymentIdQuery,
      headers: ProvidersModel.GetFiscalPropertiesByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetFiscalPropertiesByEmploymentIdResponse400,
        401: ProvidersModel.GetFiscalPropertiesByEmploymentIdResponse401,
        403: ProvidersModel.GetFiscalPropertiesByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Fiscal properties'],
        summary: 'List of fiscal properties for an employment',
        description:
          '__Activity name:__ GetFiscalPropertiesByEmploymentId\n    \n\nGet the list of fiscal properties for an employment\n',
        operationId: 'GetFiscalPropertiesByEmploymentId',
      },
    },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/fiscalproperties',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostFiscalPropertiesByEmploymentIdParams,
      headers: ProvidersModel.PostFiscalPropertiesByEmploymentIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostFiscalPropertiesByEmploymentIdResponse400,
        401: ProvidersModel.PostFiscalPropertiesByEmploymentIdResponse401,
        403: ProvidersModel.PostFiscalPropertiesByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Fiscal properties'],
        summary: 'Create a fiscal record for an employment',
        description:
          "__Activity name:__ PostFiscalPropertiesByEmploymentId\n    \n\nCreate a fiscal properties record for an employment\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
        operationId: 'PostFiscalPropertiesByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/healthcareinsuranceactconfigurations',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetHealthcareInsuranceActConfigurationByEmploymentIdParams,
      query: ProvidersModel.GetHealthcareInsuranceActConfigurationByEmploymentIdQuery,
      headers: ProvidersModel.GetHealthcareInsuranceActConfigurationByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetHealthcareInsuranceActConfigurationByEmploymentIdResponse400,
        401: ProvidersModel.GetHealthcareInsuranceActConfigurationByEmploymentIdResponse401,
        403: ProvidersModel.GetHealthcareInsuranceActConfigurationByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Healthcare Insurance Act'],
        summary: 'List of Healthcare Insurance Act records for an employment',
        description:
          '__Activity name:__ GetHealthcareInsuranceActConfigurationsByEmploymentId\n    \n\nGet the list of Healthcare Insurance Act configuration records for an employment\n',
        operationId: 'GetHealthcareInsuranceActConfigurationByEmploymentId',
      },
    },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/healthcareinsuranceactconfigurations',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostHealthcareInsuranceActConfigurationByEmploymentIdParams,
      headers: ProvidersModel.PostHealthcareInsuranceActConfigurationByEmploymentIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostHealthcareInsuranceActConfigurationByEmploymentIdResponse400,
        401: ProvidersModel.PostHealthcareInsuranceActConfigurationByEmploymentIdResponse401,
        403: ProvidersModel.PostHealthcareInsuranceActConfigurationByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Healthcare Insurance Act'],
        summary: 'Create a Healthcare Insurance Act record for an employment',
        description:
          "__Activity name:__ PostHealthcareInsuranceActConfigurationByEmploymentId\n    \n\nCreate a Healthcare Insurance Act configuration record for an employment\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
        operationId: 'PostHealthcareInsuranceActConfigurationByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/journalallocations',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetJournalAllocationsByEmploymentIdParams,
      query: ProvidersModel.GetJournalAllocationsByEmploymentIdQuery,
      headers: ProvidersModel.GetJournalAllocationsByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetJournalAllocationsByEmploymentIdResponse400,
        401: ProvidersModel.GetJournalAllocationsByEmploymentIdResponse401,
        403: ProvidersModel.GetJournalAllocationsByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Journal allocation'],
        summary: 'List of journal allocations for an employment',
        description:
          '__Activity name:__ GetJournalAllocationsByEmploymentId\n    \n\nGet the list of financial journal allocations (journaliseren module) for an employment. \n',
        operationId: 'GetJournalAllocationsByEmploymentId',
      },
    },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/journalallocations',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostJournalAllocationByEmploymentIdParams,
      headers: ProvidersModel.PostJournalAllocationByEmploymentIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostJournalAllocationByEmploymentIdResponse400,
        401: ProvidersModel.PostJournalAllocationByEmploymentIdResponse401,
        403: ProvidersModel.PostJournalAllocationByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Journal allocation'],
        summary: 'Create a new journal allocation record for an employment',
        description:
          "__Activity name:__ PostJournalAllocationByEmploymentId\n    \n\nCreate a new financial journal allocation record for an employment (journaliseren module).\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL. Possible options dependent on a specific `startPeriod` can be acquired via `/metadata/year/{year}/period/{period}\n\n__Defaults :__ There is NO /defaults endpoint available for this resource.\n",
        operationId: 'PostJournalAllocationByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/leave',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetLeaveByEmploymentIdParams,
      query: ProvidersModel.GetLeaveByEmploymentIdQuery,
      headers: ProvidersModel.GetLeaveByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetLeaveByEmploymentIdResponse400,
        401: ProvidersModel.GetLeaveByEmploymentIdResponse401,
        403: ProvidersModel.GetLeaveByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Leave'],
        summary: 'List of all the leave entries',
        description:
          '__Activity name :__ GetLeaveByEmploymentId <br/>  <br/>  Returns all the leave entries (both addition and subtraction) for the given employment.\n',
        operationId: 'GetLeaveByEmploymentId',
      },
    },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/leave',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostLeaveByEmploymentIdParams,
      headers: ProvidersModel.PostLeaveByEmploymentIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostLeaveByEmploymentIdResponse400,
        401: ProvidersModel.PostLeaveByEmploymentIdResponse401,
        403: ProvidersModel.PostLeaveByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Leave'],
        summary: 'Create a leave record for an employment',
        description:
          '__Activity name :__ PostLeaveByEmploymentId\n\nAdd a Leave record for an employment\n',
        operationId: 'PostLeaveByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/leave/defaults',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetLeaveDefaultsByEmploymentIdParams,
      query: ProvidersModel.GetLeaveDefaultsByEmploymentIdQuery,
      headers: ProvidersModel.GetLeaveDefaultsByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetLeaveDefaultsByEmploymentIdResponse400,
        401: ProvidersModel.GetLeaveDefaultsByEmploymentIdResponse401,
        403: ProvidersModel.GetLeaveDefaultsByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Leave'],
        summary: 'Get the default values to be used when POSTing a new record',
        description:
          '__Activity name :__ GetLeaveDefaultsByEmploymentId\n\nReturns the default values for all the fields. In case no default is present `null` will be returned.\n',
        operationId: 'GetLeaveDefaultsByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/leave/metadata',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetLeaveMetadataByEmploymentIdParams,
      query: ProvidersModel.GetLeaveMetadataByEmploymentIdQuery,
      headers: ProvidersModel.GetLeaveMetadataByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetLeaveMetadataByEmploymentIdResponse400,
        401: ProvidersModel.GetLeaveMetadataByEmploymentIdResponse401,
        403: ProvidersModel.GetLeaveMetadataByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Leave'],
        summary: 'Get the values for the metadata fields',
        description:
          '__Activity name :__ GetLeaveMetadataByEmploymentId\n\nReturns the metadata values for all the metadata fields.\n',
        operationId: 'GetLeaveMetadataByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/leave/overview/:year',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetLeaveOverviewByEmploymentIdandYearParams,
      headers: ProvidersModel.GetLeaveOverviewByEmploymentIdandYearHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetLeaveOverviewByEmploymentIdandYearResponse400,
        401: ProvidersModel.GetLeaveOverviewByEmploymentIdandYearResponse401,
        403: ProvidersModel.GetLeaveOverviewByEmploymentIdandYearResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Leave'],
        summary: 'Download the leave overview for an employment and year',
        description:
          '__Activity name :__ GetLeaveOverviewByEmploymentIdandYear\nDownload the leave overview for a year in a single PDF\n\n__Metadata :__ Possible options for `year` can be acquired (GET) the following URL /providers/employers/employees/employments/{employmentId}/leave/overview/metadata.\n',
        operationId: 'GetLeaveOverviewByEmploymentIdandYear',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/leave/proposedleavehours',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetProposedLeaveHoursByEmploymentIdParams,
      query: ProvidersModel.GetProposedLeaveHoursByEmploymentIdQuery,
      headers: ProvidersModel.GetProposedLeaveHoursByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetProposedLeaveHoursByEmploymentIdResponse400,
        401: ProvidersModel.GetProposedLeaveHoursByEmploymentIdResponse401,
        403: ProvidersModel.GetProposedLeaveHoursByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Leave'],
        summary: 'Get the proposed number of leave hours for an employment',
        description:
          '__Activity name :__ GetProposedLeaveHoursByEmploymentId\n\nReturns the numberOfHours (only in hours) calculated based on the employments working- hours/schedual \n\n__Note:__  The function will only work if the employment is either linked to no leave policy or linked to only leave policy(s) that use hours as the unit of leave.\n\nFurther more how the leave hours are calculated can be managed in the leave policy with the `applyLeaveSchedule` and `working hours` resource with the field `calculateUsingWorkPattern.leaveHours` The order is as follows. If calculateUsingWorkPattern.leaveHours is true the work patern from workinghours is used otherwise if applyLeaveSchedule is set to true the `leavePattern` is used otherwise the workinghours are used\n',
        operationId: 'GetProposedLeaveHoursByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/leavebalances',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetLeaveBalancesByEmploymentIdParams,
      query: ProvidersModel.GetLeaveBalancesByEmploymentIdQuery,
      headers: ProvidersModel.GetLeaveBalancesByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetLeaveBalancesByEmploymentIdResponse400,
        401: ProvidersModel.GetLeaveBalancesByEmploymentIdResponse401,
        403: ProvidersModel.GetLeaveBalancesByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Leave balance'],
        summary: 'List of yearly leave balances for each leave type.',
        description:
          '__Activity name :__ GetLeaveBalancesByEmploymentId <br/>  <br/>  Returns the yearly leave balances for each leave type.\n',
        operationId: 'GetLeaveBalancesByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/leavepolicies',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetLeavePoliciesByEmploymentIdParams,
      query: ProvidersModel.GetLeavePoliciesByEmploymentIdQuery,
      headers: ProvidersModel.GetLeavePoliciesByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetLeavePoliciesByEmploymentIdResponse400,
        401: ProvidersModel.GetLeavePoliciesByEmploymentIdResponse401,
        403: ProvidersModel.GetLeavePoliciesByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Leave policy and employment links'],
        summary: 'Get list of linked leave policies for the employment',
        description:
          '__Activity name:__ GetLeavePoliciesByEmploymentId\n    \n\nGet the list of leave policies linked to the employment.\nIf a leave policy and employment are linked, that means the employment will be provided the leave based on the policy.\n',
        operationId: 'GetLeavePoliciesByEmploymentId',
      },
    },
  )
  .patch(
    '/providers/employers/employees/employments/:employmentId/leavepolicies',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PatchLeavePoliciesByEmploymentIdParams,
      headers: ProvidersModel.PatchLeavePoliciesByEmploymentIdHeaders,
      body: ProvidersModel.PatchLeavePoliciesByEmploymentIdBody,
      response: {
        200: t.Void(),
        400: ProvidersModel.PatchLeavePoliciesByEmploymentIdResponse400,
        401: ProvidersModel.PatchLeavePoliciesByEmploymentIdResponse401,
        403: ProvidersModel.PatchLeavePoliciesByEmploymentIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PatchLeavePoliciesByEmploymentIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Leave policy and employment links'],
        summary: 'Link or unlink leave policies for the employment',
        description:
          "__Activity name:__ PatchLeavePoliciesByEmploymentId\n\n__Metadata :__ Possible options can be acquired (GET) by adding `/metadata` to the POST URL.\n\nThis endpoint enables the user to link or unlink multiple 'linkages' with one call.\n",
        operationId: 'PatchLeavePoliciesByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/leaverequests',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetLeaveRequestsByEmploymentIdParams,
      query: ProvidersModel.GetLeaveRequestsByEmploymentIdQuery,
      headers: ProvidersModel.GetLeaveRequestsByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetLeaveRequestsByEmploymentIdResponse400,
        401: ProvidersModel.GetLeaveRequestsByEmploymentIdResponse401,
        403: ProvidersModel.GetLeaveRequestsByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Leave request'],
        summary: 'leave requests by employment',
        description:
          '__Activity name :__ GetLeaveRequestsByEmploymentId\n\nGet a list of all leave requests for the given employment\n',
        operationId: 'GetLeaveRequestsByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/notes',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetEmploymentNotesByEmploymentIdParams,
      query: ProvidersModel.GetEmploymentNotesByEmploymentIdQuery,
      headers: ProvidersModel.GetEmploymentNotesByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetEmploymentNotesByEmploymentIdResponse400,
        401: ProvidersModel.GetEmploymentNotesByEmploymentIdResponse401,
        403: ProvidersModel.GetEmploymentNotesByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Employment notes'],
        summary: 'Get a list of notes for an employment.',
        description:
          '__Activity name :__ GetEmploymentNotesByEmploymentId\n\nGet a list of notes, available for the user, for the employment. \n',
        operationId: 'GetEmploymentNotesByEmploymentId',
      },
    },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/notes',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostEmploymentNoteByEmploymentIdParams,
      headers: ProvidersModel.PostEmploymentNoteByEmploymentIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostEmploymentNoteByEmploymentIdResponse400,
        401: ProvidersModel.PostEmploymentNoteByEmploymentIdResponse401,
        403: ProvidersModel.PostEmploymentNoteByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Employment notes'],
        summary: 'Add a note for an employment',
        description:
          "__Activity name :__ PostEmploymentNoteByEmploymentId\n\n__Metadata:__ Possible options for fields of the type 'metadata' can be acquired(GET)by adding `/metadata` to the POST URL.\n\n__Defaults:__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
        operationId: 'PostEmploymentNoteByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/organizationalentities',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetOrganizationalEntitiesByEmploymentIdParams,
      query: ProvidersModel.GetOrganizationalEntitiesByEmploymentIdQuery,
      headers: ProvidersModel.GetOrganizationalEntitiesByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetOrganizationalEntitiesByEmploymentIdResponse400,
        401: ProvidersModel.GetOrganizationalEntitiesByEmploymentIdResponse401,
        403: ProvidersModel.GetOrganizationalEntitiesByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Organizational entity'],
        summary: 'List of organizational entities for an employment',
        description:
          '__Activity name:__ GetOrganizationalEntitiesByEmploymentId\n    \n\nGet the list of organizational entities for an employment\n',
        operationId: 'GetOrganizationalEntitiesByEmploymentId',
      },
    },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/organizationalentities',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostOrganizationalEntityByEmploymentIdParams,
      headers: ProvidersModel.PostOrganizationalEntityByEmploymentIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostOrganizationalEntityByEmploymentIdResponse400,
        401: ProvidersModel.PostOrganizationalEntityByEmploymentIdResponse401,
        403: ProvidersModel.PostOrganizationalEntityByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Organizational entity'],
        summary: 'Create an organizational entity for an employment',
        description:
          "__Activity name:__ PostOrganizationalEntityByEmploymentId\n    \n\nCreate an organizational entity for an employment\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
        operationId: 'PostOrganizationalEntityByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/otherPayrollVariables',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetOtherPayrollVariablesByEmploymentIdParams,
      query: ProvidersModel.GetOtherPayrollVariablesByEmploymentIdQuery,
      headers: ProvidersModel.GetOtherPayrollVariablesByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetOtherPayrollVariablesByEmploymentIdResponse400,
        401: ProvidersModel.GetOtherPayrollVariablesByEmploymentIdResponse401,
        403: ProvidersModel.GetOtherPayrollVariablesByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Other payroll variables'],
        summary: 'List of other payroll variables for an employment',
        description:
          '__Activity name :__ GetOtherPayrollVariablesByEmploymentId\n\nGet a list of the other payroll variables for an employment Other payroll variables are a set of infrequently used properties for the payroll (wage tax and pension) proces\n',
        operationId: 'GetOtherPayrollVariablesByEmploymentId',
      },
    },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/otherPayrollVariables',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostOtherPayrollVariablesByEmploymentIdParams,
      headers: ProvidersModel.PostOtherPayrollVariablesByEmploymentIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostOtherPayrollVariablesByEmploymentIdResponse400,
        401: ProvidersModel.PostOtherPayrollVariablesByEmploymentIdResponse401,
        403: ProvidersModel.PostOtherPayrollVariablesByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Other payroll variables'],
        summary: 'Add other payroll variables for an employment',
        description:
          "__Activity name :__ PostOtherPayrollVariablesByEmploymentId\n\nAdd other payroll variables for an employment.\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
        operationId: 'PostOtherPayrollVariablesByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/paymentinformationnonsepa',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetPaymentInformationNonSepaByEmploymentIdParams,
      query: ProvidersModel.GetPaymentInformationNonSepaByEmploymentIdQuery,
      headers: ProvidersModel.GetPaymentInformationNonSepaByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetPaymentInformationNonSepaByEmploymentIdResponse400,
        401: ProvidersModel.GetPaymentInformationNonSepaByEmploymentIdResponse401,
        403: ProvidersModel.GetPaymentInformationNonSepaByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payment information non-SEPA'],
        summary: 'Get a list of payment information non-SEPA',
        description:
          '__Activity name :__ GetPaymentInformationNonSepaByEmploymentId\n\nGet a list of payment information for non-SEPA bank accounts for an employment. These are payments to be performed that will NOT be based on an IBAN (which is the standard), so this is mostly useful for foreign payments that are not based within a SEPA-country. \n\nFor a specific payroll component, the record indicates to which account payments will be made.  This includes, but is not limited to, the payment of wages for an employment.\n\nFor each payroll component there can only be one payment Information record per employment.\n',
        operationId: 'GetPaymentInformationNonSepaByEmploymentId',
      },
    },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/paymentinformationnonsepa',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostPaymentInformationNonSepaByEmploymentIdParams,
      headers: ProvidersModel.PostPaymentInformationNonSepaByEmploymentIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostPaymentInformationNonSepaByEmploymentIdResponse400,
        401: ProvidersModel.PostPaymentInformationNonSepaByEmploymentIdResponse401,
        403: ProvidersModel.PostPaymentInformationNonSepaByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payment information non-SEPA'],
        summary: 'Create a new payment information non-SEPA record',
        description:
          "__Activity name :__ PostPaymentInformationNonSepaByEmploymentId\n\nCreate a new payment information non-SEPA record for an employment. For each unique payroll component there can only be one payment information non-SEPA record per employment.\n\n__Metadata :__ Possible values for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the URL\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
        operationId: 'PostPaymentInformationNonSepaByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/paymentinformationsepa',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetPaymentInformationSepaByEmploymentIdParams,
      query: ProvidersModel.GetPaymentInformationSepaByEmploymentIdQuery,
      headers: ProvidersModel.GetPaymentInformationSepaByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetPaymentInformationSepaByEmploymentIdResponse400,
        401: ProvidersModel.GetPaymentInformationSepaByEmploymentIdResponse401,
        403: ProvidersModel.GetPaymentInformationSepaByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payment information'],
        summary: 'Get a list of payment information sepa',
        description:
          "__Activity name :__ GetPaymentInformationSepaByEmploymentId\n\nGet a list of payment information for SEPA bank accounts (IBAN's) for an employment.\n \nFor a specific payroll component, the record indicates to which IBAN payments will be made. \nThis includes, but is not limited to, the payment of wages for an employment.\n \nFor each payroll component there can only be one payment information record per employment.\n",
        operationId: 'GetPaymentInformationSepaByEmploymentId',
      },
    },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/paymentinformationsepa',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostPaymentInformationSepaByEmploymentIdParams,
      headers: ProvidersModel.PostPaymentInformationSepaByEmploymentIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostPaymentInformationSepaByEmploymentIdResponse400,
        401: ProvidersModel.PostPaymentInformationSepaByEmploymentIdResponse401,
        403: ProvidersModel.PostPaymentInformationSepaByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payment information'],
        summary: 'create a new payment information sepa record',
        description:
          "__Activity name :__ PostPaymentInformationSepaByEmploymentId\n\nCreate a new Payment information SEPA record for an employment.<br/> For each unique payroll component there can only be one payment record per employment.\n\n__Metadata :__ Possible values for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the URL\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
        operationId: 'PostPaymentInformationSepaByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/paymentinformationsepaseparatepayments',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetPaymentInformationSepaSeparatePaymentByEmploymentIdParams,
      query: ProvidersModel.GetPaymentInformationSepaSeparatePaymentByEmploymentIdQuery,
      headers: ProvidersModel.GetPaymentInformationSepaSeparatePaymentByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetPaymentInformationSepaSeparatePaymentByEmploymentIdResponse400,
        401: ProvidersModel.GetPaymentInformationSepaSeparatePaymentByEmploymentIdResponse401,
        403: ProvidersModel.GetPaymentInformationSepaSeparatePaymentByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payment information separate payments'],
        summary: 'Get a list of payment information SEPA separate payment records',
        description:
          "__Activity name :__ GetPaymentInformationSepaSeparatePaymentByEmploymentId\n\nGet a list of records that indicate, if applicable, the bank account(s) (i.e. IBAN's) where a given amount of the net salary for this employment will be paid to.\n",
        operationId: 'GetPaymentInformationSepaSeparatePaymentByEmploymentId',
      },
    },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/paymentinformationsepaseparatepayments',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostPaymentInformationSepaSeparatePaymentByEmploymentIdParams,
      headers: ProvidersModel.PostPaymentInformationSepaSeparatePaymentByEmploymentIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostPaymentInformationSepaSeparatePaymentByEmploymentIdResponse400,
        401: ProvidersModel.PostPaymentInformationSepaSeparatePaymentByEmploymentIdResponse401,
        403: ProvidersModel.PostPaymentInformationSepaSeparatePaymentByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payment information separate payments'],
        summary: 'Create a new payment information SEPA separate payment record',
        description:
          "__Activity name :__ PostPaymentInformationSepaSeparatePaymentByEmploymentId\n\nCreate a new payment information SEPA separate payment record for an employment.<br/>\n\n__Metadata :__ Not applicable for this resource.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
        operationId: 'PostPaymentInformationSepaSeparatePaymentByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/payrollSimulatorData',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetPayrollSimulatorDataByEmploymentIdParams,
      query: ProvidersModel.GetPayrollSimulatorDataByEmploymentIdQuery,
      headers: ProvidersModel.GetPayrollSimulatorDataByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetPayrollSimulatorDataByEmploymentIdResponse400,
        401: ProvidersModel.GetPayrollSimulatorDataByEmploymentIdResponse401,
        403: ProvidersModel.GetPayrollSimulatorDataByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll simulator'],
        summary: 'Overview of the data used in a payroll simulation',
        description:
          '__Activity name :__ GetPayrollSimulatorDataByEmploymentId\n\nGet an overview of the data used in a payroll simulation\n',
        operationId: 'GetPayrollSimulatorDataByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/payrollperioddata',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetPayrollPeriodDataByEmploymentIdParams,
      query: ProvidersModel.GetPayrollPeriodDataByEmploymentIdQuery,
      headers: ProvidersModel.GetPayrollPeriodDataByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetPayrollPeriodDataByEmploymentIdResponse400,
        401: ProvidersModel.GetPayrollPeriodDataByEmploymentIdResponse401,
        403: ProvidersModel.GetPayrollPeriodDataByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll period data'],
        summary: 'list of payroll period data',
        description:
          '__Activity name :__ GetPayrollPeriodDataByEmploymentId <br/> <br/> Get a list of all payroll period data for an employment. Payroll period data relates to a single payroll period.\n',
        operationId: 'GetPayrollPeriodDataByEmploymentId',
      },
    },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/payrollperioddata',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostPayrollPeriodDataByEmploymentIdParams,
      headers: ProvidersModel.PostPayrollPeriodDataByEmploymentIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostPayrollPeriodDataByEmploymentIdResponse400,
        401: ProvidersModel.PostPayrollPeriodDataByEmploymentIdResponse401,
        403: ProvidersModel.PostPayrollPeriodDataByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll period data'],
        summary: 'Create an payroll period data record for an employment',
        description:
          "__Activity name :__ PostPayrollPeriodDataByEmploymentId <br/> <br/>         Create a payroll period date record for an employment <br/> <br/> __Metadata :__ <br/> Possible values for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL <br/> Possible values for fields of the type 'metadata' that are PERIOD-specific can be acquired (GET) by adding `/metadata/year/{year}/period/{periodNumber}` to the POST URL <br/> __Default values :__ <br/> * Default values may be acquired by adding `/defaults` (GET) to the POST url\n",
        operationId: 'PostPayrollPeriodDataByEmploymentId',
      },
    },
  )
  .patch(
    '/providers/employers/employees/employments/:employmentId/payrollperioddata',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PatchPayrollPeriodDataByEmploymentIdParams,
      query: ProvidersModel.PatchPayrollPeriodDataByEmploymentIdQuery,
      headers: ProvidersModel.PatchPayrollPeriodDataByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PatchPayrollPeriodDataByEmploymentIdResponse400,
        401: ProvidersModel.PatchPayrollPeriodDataByEmploymentIdResponse401,
        403: ProvidersModel.PatchPayrollPeriodDataByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll period data'],
        summary: 'Insert or update payroll period data',
        description:
          "**This endpoint is the REST alternative to the ImporteerGegevens (Variabele Gegevens) SOAP webservice functionality**  <br/> <br/> __Activity name :__ PatchPayrollPeriodDataByEmploymentId <br/> <br/>         This endpoint is typically used by applications that are considered to be leading in regard to the values for the payroll components they manage. For most (external) applications this will the most viable endpoint to achieve that functionality. Loket considers these parties as not interested in the current state of the payroll period data in the Loket.nl database. This endpoint is provided to make these scenarios easier to implement since no GET call is required to determine whether a POST or PUT call is to be performed to either insert or update payroll period data.\nBased on the current state of the database Loket.nl will either insert a new record or update the existing record with the supplied data.\n* A new record is created when the combination of `payrollPeriod`, `shift`, `payslipType`, `distributionUnit`, `costCenter` and `costUnit` is valid and _does not_ exist for the employment. Next to that, the objects consisting of `payrollComponent`, `value` and `attribute` are inserted into the database. <br />\n* An update is performed when the combination of `payrollPeriod`, `shift`, `payslipType`, `distributionUnit`, `costCenter` and `costUnit` _does_ exist for the employment. In that case the specified objects consisting of `payrollComponent`, `value` and `attribute` are inserted into the database, overwriting existing values. Existing records with a `payrollComponent.key` that is not supplied in the request are not modified. <br/> <br/> __Metadata :__ <br/> Possible values for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PATCH URL <br/> Possible values for fields of the type 'metadata' that are PERIOD-specific can be acquired (GET) by adding `/metadata/year/{year}/period/{periodNumber}` to the PATCH URL     <br/> <br/>   __Default values :__ <br/> Default values may be acquired by adding `/defaults` (GET) to the PATCH url . It is very much (!!!) recommended to acquire the defaults-objects first and use that information when inserting data for this employment. I.e. use the default values for costCenter, shift etcetera and the complement the object with the payroll components you want to provide. <br/> <br/>      __Extra background reading :__ <br/> It may be useful to read more about payroll period data (variabele gegevens, mutaties) on the Loket.nl [helpdesk portal](https://helpdesk.loket.nl/hc/nl/articles/115003667669-Variabele-mutaties-Individuele-vastlegging). Please note that this information is in Dutch and access is required. <br/>\n",
        operationId: 'PatchPayrollPeriodDataByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/payrollperiodresults/year/:year',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetPayrollPeriodResultsByEmploymentIdAndYearParams,
      headers: ProvidersModel.GetPayrollPeriodResultsByEmploymentIdAndYearHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetPayrollPeriodResultsByEmploymentIdAndYearResponse400,
        401: ProvidersModel.GetPayrollPeriodResultsByEmploymentIdAndYearResponse401,
        403: ProvidersModel.GetPayrollPeriodResultsByEmploymentIdAndYearResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payslip'],
        summary: 'Get payroll period results of an employment for a year',
        description:
          "__Activity name :__ GetPayrollPeriodResultsByEmploymentIdAndYear\n\nDownload the payroll results (conform overzicht strook) of an employment per payroll period for the provided year.\n\n**Please note the following:**  There is a major functional difference between acquiring the payslips per payroll run or acquiring payroll results per payroll period(in this case a year). In Loket, for each (approved) run there will be payroll results for that run. Each employment with any results in that payroll run will have (one or more) payslips, these are the payroll results/ payslips for that run. Often these results relate to the payroll period for which that payroll run is performed, but the results may apply to other payroll periods. __For example:__ the payroll run for March may contain results that apply to the months January and/or February. (this may occur within a specific year)\n\n* Requesting payslips/results per RUN will provide you all payroll results from that specific payrollrun regardless of the period it applies to.\n* Requesting PERIOD results will provide you all (approved) payroll results for that period regardless of the payroll run it comes from.\n\nDe facto the payslips/results per RUN are your actual payslips (loonstrook). The results per period are more useful as an overview per period (overzichtstrook).\n\nOne more remark: the response of this endpoint is dependent on the role of the user. If the user has role 'werknemer' than the results shown are only based on those approved payroll runs where the ESS-date is on or before today. For other users the results will contain data from all approved payroll runs regardless of ESS-date.\n",
        operationId: 'GetPayrollPeriodResultsByEmploymentIdAndYear',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/payslips',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetPayslipsByEmploymentIdParams,
      query: ProvidersModel.GetPayslipsByEmploymentIdQuery,
      headers: ProvidersModel.GetPayslipsByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetPayslipsByEmploymentIdResponse400,
        401: ProvidersModel.GetPayslipsByEmploymentIdResponse401,
        403: ProvidersModel.GetPayslipsByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payslip'],
        summary: 'List of payslips for an employment',
        description:
          "__Activity name :__ GetPayslipsByEmploymentId\n\nGet a list of payslips for the specified employment, including the GUID of the corresponding payroll run.\n\nThe function of this endpoint is dependent on the role of the user;\n* For users with the role of 'werknemer';  The endpoint only returns results for payrollruns that have the status 'approved' AND for which results of the payroll are available for ESS (based on the ESS-date of the payrollrun) .\n* For users with any other role (in most cases); the endpoin returns results for approved payrollruns irregardless of the ESS date.\n",
        operationId: 'GetPayslipsByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/payslips/summary/:payrollPeriodId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetPayrollPeriodSummaryByEmploymentIdAndPayrollPeriodIdParams,
      headers: ProvidersModel.GetPayrollPeriodSummaryByEmploymentIdAndPayrollPeriodIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetPayrollPeriodSummaryByEmploymentIdAndPayrollPeriodIdResponse400,
        401: ProvidersModel.GetPayrollPeriodSummaryByEmploymentIdAndPayrollPeriodIdResponse401,
        403: ProvidersModel.GetPayrollPeriodSummaryByEmploymentIdAndPayrollPeriodIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payslip'],
        summary: 'Download a cummulative payslip for a single payroll period',
        description:
          '__Activity name :__ GetPayrollPeriodSummaryByEmploymentIdAndPayrollPeriodId\n\nDownload a cummulative payslip for a single payroll period in a single PDF.\n\ne.g. If the employment has to payslips for a single period this endpoint will return one (summary)payslip that is the cummaltion of both the payslips.\n\n__Metadata :__ Possible options for `payrollPeriodId` can be acquired (GET) the following URL /providers/employers/employees/employments/{employmentId}/payslips/summary/metadata.\nPlease note that the returned payroll periods are dependend on the year filter setting for the employer. The options are, return payroll periodes for:\n \n* current payroll year * current and previous payroll year * all payroll years\n',
        operationId: 'GetPayrollPeriodSummaryByEmploymentIdAndPayrollPeriodId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/payslips/:payrollrunId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetPayslipsByEmploymentIdAndPayrollRunIdParams,
      headers: ProvidersModel.GetPayslipsByEmploymentIdAndPayrollRunIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetPayslipsByEmploymentIdAndPayrollRunIdResponse400,
        401: ProvidersModel.GetPayslipsByEmploymentIdAndPayrollRunIdResponse401,
        403: ProvidersModel.GetPayslipsByEmploymentIdAndPayrollRunIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payslip'],
        summary: 'Download payslips of an employment for a payrollrun',
        description:
          '__Activity name :__ GetPayslipsByEmploymentIdAndPayrollRunId\n\nDownload the payslips or its underlying payroll results of an employment for the specified payrollrun\n\n**Please note: this endpoint has two types of output:**\n* the payslip(s) as a single PDF-file\n* the underlying payroll result data for the payslip(s) in JSON-format  \n\nThis may be specified by providing the desired format in the `Accept` header of your request.\n',
        operationId: 'GetPayslipsByEmploymentIdAndPayrollRunId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/payslips/:payrollrunId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetPayslipsByEmploymentIdAndYearParams,
      headers: ProvidersModel.GetPayslipsByEmploymentIdAndYearHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetPayslipsByEmploymentIdAndYearResponse400,
        401: ProvidersModel.GetPayslipsByEmploymentIdAndYearResponse401,
        403: ProvidersModel.GetPayslipsByEmploymentIdAndYearResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payslip'],
        summary: 'Download payslips for an employment and year',
        description:
          '__Activity name :__ GetPayslipsByEmploymentIdAndYear\n\nDownload the payslips for a payroll year in a single PDF\n\n__Metadata :__ Possible options for `year` can be acquired (GET) the following URL /providers/employers/employees/employments/{employmentId}/payslips/metadata.\n',
        operationId: 'GetPayslipsByEmploymentIdAndYear',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/pensionbenefits',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetPensionBenefitsByEmploymentIdParams,
      query: ProvidersModel.GetPensionBenefitsByEmploymentIdQuery,
      headers: ProvidersModel.GetPensionBenefitsByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetPensionBenefitsByEmploymentIdResponse400,
        401: ProvidersModel.GetPensionBenefitsByEmploymentIdResponse401,
        403: ProvidersModel.GetPensionBenefitsByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Pension benefit'],
        summary: 'List pension benefit',
        description:
          '__Activity name :__ GetPensionBenefitsByEmploymentId\n\nGet a list of the pension benefits of the employment.\n\n__Note:__ Loket.nl has different ways to register pension benefit. \n',
        operationId: 'GetPensionBenefitsByEmploymentId',
      },
    },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/pensionbenefits',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostPensionBenefitByEmploymentIdParams,
      headers: ProvidersModel.PostPensionBenefitByEmploymentIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostPensionBenefitByEmploymentIdResponse400,
        401: ProvidersModel.PostPensionBenefitByEmploymentIdResponse401,
        403: ProvidersModel.PostPensionBenefitByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Pension benefit'],
        summary: 'Add a pension benefit for an employment',
        description:
          '__Activity name :__ PostPensionBenefitByEmploymentId\n\n__Metadata :__ No metadata\n\n__Defaults :__ No default values\n',
        operationId: 'PostPensionBenefitByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/protectedearnings',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetProtectedEarningsByEmploymentIdParams,
      query: ProvidersModel.GetProtectedEarningsByEmploymentIdQuery,
      headers: ProvidersModel.GetProtectedEarningsByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetProtectedEarningsByEmploymentIdResponse400,
        401: ProvidersModel.GetProtectedEarningsByEmploymentIdResponse401,
        403: ProvidersModel.GetProtectedEarningsByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Protected earnings'],
        summary: 'Get a list of protected earnings records',
        description:
          '__Activity name :__ GetProtectedEarningsByEmploymentId\n\nGet a list of protected earnings records\n',
        operationId: 'GetProtectedEarningsByEmploymentId',
      },
    },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/protectedearnings',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostProtectedEarningsByEmploymentIdParams,
      headers: ProvidersModel.PostProtectedEarningsByEmploymentIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostProtectedEarningsByEmploymentIdResponse400,
        401: ProvidersModel.PostProtectedEarningsByEmploymentIdResponse401,
        403: ProvidersModel.PostProtectedEarningsByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Protected earnings'],
        summary: 'Create a new protected earnings record',
        description:
          "__Activity name :__ PostProtectedEarningsByEmploymentId\n\nCreate a new protected earnings record for an employment.\n\n__Metadata :__ There is no metadata for this resource\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
        operationId: 'PostProtectedEarningsByEmploymentId',
      },
    },
  )
  .patch(
    '/providers/employers/employees/employments/:employmentId/reinstate',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PatchReinstateByEmploymentIdParams,
      headers: ProvidersModel.PatchReinstateByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PatchReinstateByEmploymentIdResponse400,
        401: ProvidersModel.PatchReinstateByEmploymentIdResponse401,
        403: ProvidersModel.PatchReinstateByEmploymentIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PatchReinstateByEmploymentIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Employment'],
        summary: 'Undo termination for an employment.',
        description:
          "__Activity name :__  PatchReinstateByEmploymentId\n\nreinstate for an employment. <br/> Effectively,  termination is reversed by using this endpoint and therefore the employment will be considered active again. \n\nMaak een uitdienst melding ongedaan.<br/> Effectief gezien, 'datum uit dienst' gegevens worden teruggedraaid waardoor het dienstverband weer als actief zal worden beschouwd in Loket <br/>\n",
        operationId: 'PatchReinstateByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/socialsecuritybenefits',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetSocialSecurityBenefitByEmploymentIdParams,
      query: ProvidersModel.GetSocialSecurityBenefitByEmploymentIdQuery,
      headers: ProvidersModel.GetSocialSecurityBenefitByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetSocialSecurityBenefitByEmploymentIdResponse400,
        401: ProvidersModel.GetSocialSecurityBenefitByEmploymentIdResponse401,
        403: ProvidersModel.GetSocialSecurityBenefitByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Social security benefits'],
        summary: 'List of social security benefits records for an employment',
        description:
          '__Activity name:__ GetSocialSecurityBenefitsByEmploymentId\n    \n\nGet the list of social security benefits records for an employment\n',
        operationId: 'GetSocialSecurityBenefitByEmploymentId',
      },
    },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/socialsecuritybenefits',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostSocialSecurityBenefitByEmploymentIdParams,
      headers: ProvidersModel.PostSocialSecurityBenefitByEmploymentIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostSocialSecurityBenefitByEmploymentIdResponse400,
        401: ProvidersModel.PostSocialSecurityBenefitByEmploymentIdResponse401,
        403: ProvidersModel.PostSocialSecurityBenefitByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Social security benefits'],
        summary: 'Create a social security benefits record for an employment',
        description:
          "__Activity name:__ PostSocialSecurityBenefitByEmploymentId\n    \n\nCreate a social security benefits record for an employment\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
        operationId: 'PostSocialSecurityBenefitByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/socialsecurityconfigurations',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetSocialSecurityConfigurationByEmploymentIdParams,
      query: ProvidersModel.GetSocialSecurityConfigurationByEmploymentIdQuery,
      headers: ProvidersModel.GetSocialSecurityConfigurationByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetSocialSecurityConfigurationByEmploymentIdResponse400,
        401: ProvidersModel.GetSocialSecurityConfigurationByEmploymentIdResponse401,
        403: ProvidersModel.GetSocialSecurityConfigurationByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Social security'],
        summary: 'List of social security records for an employment',
        description:
          '__Activity name:__ GetSocialSecurityConfigurationsByEmploymentId\n    \n\nGet the list of social security configuration records for an employment\n',
        operationId: 'GetSocialSecurityConfigurationByEmploymentId',
      },
    },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/socialsecurityconfigurations',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostSocialSecurityConfigurationByEmploymentIdParams,
      headers: ProvidersModel.PostSocialSecurityConfigurationByEmploymentIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostSocialSecurityConfigurationByEmploymentIdResponse400,
        401: ProvidersModel.PostSocialSecurityConfigurationByEmploymentIdResponse401,
        403: ProvidersModel.PostSocialSecurityConfigurationByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Social security'],
        summary: 'Create a social security record for an employment',
        description:
          "__Activity name:__ PostSocialSecurityConfigurationByEmploymentId\n    \n\nCreate a social security configuration record for an employment\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
        operationId: 'PostSocialSecurityConfigurationByEmploymentId',
      },
    },
  )
  .patch(
    '/providers/employers/employees/employments/:employmentId/terminate',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PatchTerminateByEmploymentIdParams,
      headers: ProvidersModel.PatchTerminateByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PatchTerminateByEmploymentIdResponse400,
        401: ProvidersModel.PatchTerminateByEmploymentIdResponse401,
        403: ProvidersModel.PatchTerminateByEmploymentIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PatchTerminateByEmploymentIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Employment'],
        summary: 'Terminate an employment.',
        description:
          "__Activity name :__  PatchTerminateByEmploymentId\n\nTerminate an employment. Effectively, the `endDate` of the employment will be set to the given date.<br/> Please note that setting the `endDate` for an employment affects multiple resources in Loket (e.g. wage, workingHours and absence). Note that the termination date is to be filled with the last day of employment.<br/>\n\nIf the termination needs to be reversed use the `../employments/{employmentId}/reinstate` endpoint. <br/> If the termination needs to be changed, use this endpoint to revise the termination data<br/>\n\nThe metadata for endOfEmploymentReason and endOfEmploymentReasonTaxAuthorities are included in the 'regular' metadata-endpoint of the Employment resource. \n",
        operationId: 'PatchTerminateByEmploymentId',
      },
    },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/transitioncompensation',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostTransitionCompensationEmploymentByEmploymentIdParams,
      headers: ProvidersModel.PostTransitionCompensationEmploymentByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PostTransitionCompensationEmploymentByEmploymentIdResponse400,
        401: ProvidersModel.PostTransitionCompensationEmploymentByEmploymentIdResponse401,
        403: ProvidersModel.PostTransitionCompensationEmploymentByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Create employment'],
        summary: 'Create transition compensation employment for existing employment',
        description:
          '__Activity name :__ PostTransitionCompensationEmploymentByEmploymentId\n\nCreate an additional employment for an already existing and terminated employment with the sole purpose to pay out a transition compensation.\n',
        operationId: 'PostTransitionCompensationEmploymentByEmploymentId',
      },
    },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/transitioncompensation/calculate',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostCalculateTransitionCompensationByEmploymentIdParams,
      headers: ProvidersModel.PostCalculateTransitionCompensationByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PostCalculateTransitionCompensationByEmploymentIdResponse400,
        401: ProvidersModel.PostCalculateTransitionCompensationByEmploymentIdResponse401,
        403: ProvidersModel.PostCalculateTransitionCompensationByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Transition compensation'],
        summary: 'Calculate transition compensation',
        description:
          'This is a controller endpoint to perform a calculation. No actual data will be stored as a result of these actions.\n\n__Activity name :__ PostCalculateTransitionCompensationByEmploymentId\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults` to the POST URL. This will only include the default values for the input parameter fields (the actual calculation of the transition compensation is not part of that)\n\nA calculation help for determining the transition compensation amount. (rekenhulp transitievergoeding)\n',
        operationId: 'PostCalculateTransitionCompensationByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/transitioncompensation/calculate/defaults',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetCalculateTransitionCompensationDefaultsByEmploymentIdParams,
      headers: ProvidersModel.GetCalculateTransitionCompensationDefaultsByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetCalculateTransitionCompensationDefaultsByEmploymentIdResponse400,
        401: ProvidersModel.GetCalculateTransitionCompensationDefaultsByEmploymentIdResponse401,
        403: ProvidersModel.GetCalculateTransitionCompensationDefaultsByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Transition compensation'],
        summary: 'Get default input parameters transition compensation',
        description:
          '__Activity name :__ GetCalculateTransitionCompensationDefaultsByEmploymentId\n\n\n Get the default values of the input parameters for the POST action.\n',
        operationId: 'GetCalculateTransitionCompensationDefaultsByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/wachtgeld',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetWachtgeldByEmploymentIdParams,
      query: ProvidersModel.GetWachtgeldByEmploymentIdQuery,
      headers: ProvidersModel.GetWachtgeldByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetWachtgeldByEmploymentIdResponse400,
        401: ProvidersModel.GetWachtgeldByEmploymentIdResponse401,
        403: ProvidersModel.GetWachtgeldByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Wachtgeld'],
        summary: 'List wachtgeld',
        description:
          '__Activity name :__ GetWachtgeldByEmploymentId\n\nGet a list of wachtgeld of the employment.\n\n__Note:__ Wachtgeld, or redundancy pay, is an additional benefit that you receive on top of your unemployment benefit.\n',
        operationId: 'GetWachtgeldByEmploymentId',
      },
    },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/wachtgeld',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostWachtgeldByEmploymentIdParams,
      headers: ProvidersModel.PostWachtgeldByEmploymentIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostWachtgeldByEmploymentIdResponse400,
        401: ProvidersModel.PostWachtgeldByEmploymentIdResponse401,
        403: ProvidersModel.PostWachtgeldByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Wachtgeld'],
        summary: 'Add a wachtgeld for an employment',
        description:
          "__Activity name :__ PostWachtgeldByEmploymentId __Metadata:__ Possible options for fields of the type 'metadata' can be acquired(GET)by adding `/metadata` to the POST URL. __Defaults:__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
        operationId: 'PostWachtgeldByEmploymentId',
      },
    },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/wageprojection',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostWageProjectionByEmploymentIdParams,
      headers: ProvidersModel.PostWageProjectionByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PostWageProjectionByEmploymentIdResponse400,
        401: ProvidersModel.PostWageProjectionByEmploymentIdResponse401,
        403: ProvidersModel.PostWageProjectionByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Wage projection'],
        summary: 'Perform a wage projection',
        description:
          '__Activity name :__ PostWageProjectionByEmploymentId\n\nThis endpoint can only be used for employments that are already known in the loket.nl system.\n\n__Metadata :__  No metadata endpoint available for this controller endpoint.\n\n__Defaults :__ No defaults endpoint available for this controller endpoint.',
        operationId: 'PostWageProjectionByEmploymentId',
      },
    },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/wageprojection/basedOnDefaultClaConfiguration',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostWageprojectionBasedOnDefaultClaConfigurationByEmploymentIdParams,
      headers: ProvidersModel.PostWageprojectionBasedOnDefaultClaConfigurationByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PostWageprojectionBasedOnDefaultClaConfigurationByEmploymentIdResponse400,
        401: ProvidersModel.PostWageprojectionBasedOnDefaultClaConfigurationByEmploymentIdResponse401,
        403: ProvidersModel.PostWageprojectionBasedOnDefaultClaConfigurationByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Wage projection'],
        summary: 'Perform a wage projection based on a default CLA configuration',
        description:
          '__Activity name :__ PostWageprojectionBasedOnDefaultClaConfigurationByEmploymentId\n\nThis endpoint can be used to calculate a wage projection based on a default collective labor agreement (CLA) configuration.  The input fields allow for certain customizations.\n\n__Metadata :__  No metadata endpoint available for this controller endpoint.\n\n__Defaults :__ No defaults endpoint available for this controller endpoint.',
        operationId: 'PostWageprojectionBasedOnDefaultClaConfigurationByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/wages',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetWagesByEmploymentIdParams,
      query: ProvidersModel.GetWagesByEmploymentIdQuery,
      headers: ProvidersModel.GetWagesByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetWagesByEmploymentIdResponse400,
        401: ProvidersModel.GetWagesByEmploymentIdResponse401,
        403: ProvidersModel.GetWagesByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Wage'],
        summary: 'List of wages for an employment',
        description:
          '__Activity name :__ GetWagesByEmploymentId\n\nGet the list of wages for the employment\n',
        operationId: 'GetWagesByEmploymentId',
      },
    },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/wages',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostWageByEmploymentIdParams,
      headers: ProvidersModel.PostWageByEmploymentIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostWageByEmploymentIdResponse400,
        401: ProvidersModel.PostWageByEmploymentIdResponse401,
        403: ProvidersModel.PostWageByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Wage'],
        summary: 'Create an wage for an employment',
        description:
          "__Activity name :__ PostWageByEmploymentId\n\nCreate a new wage record for the given employment\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST Wage URL.\n\n        \nThe possible options for `payGrade` are scoped by a `payScale`. To obtain the pay grades for a pay scale a metadata call has to be performed with the following format `../wages/metadata/payscale/{key}`. Where {key} is the key of the `payScale` (obtained via the first metadata call) for which the pay grades are to be returned.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL and performing a GET action.\n",
        operationId: 'PostWageByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/wagesheet/:year',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetWageSheetByEmploymentIdAndYearParams,
      headers: ProvidersModel.GetWageSheetByEmploymentIdAndYearHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetWageSheetByEmploymentIdAndYearResponse400,
        401: ProvidersModel.GetWageSheetByEmploymentIdAndYearResponse401,
        403: ProvidersModel.GetWageSheetByEmploymentIdAndYearResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payslip'],
        summary: 'Download wage sheets for an employment',
        description:
          '__Activity name :__ GetWageSheetByEmploymentIdAndYear\n\nDownload the wagesheet (loonstaat) for a payroll year\n\n__Metadata :__ Possible options for `year` can be acquired (GET) the following URL /providers/employers/employees/employments/{employmentId}/wagesheet/metadata.\n\nReturns the wage sheets for an employment\n',
        operationId: 'GetWageSheetByEmploymentIdAndYear',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/workinghours',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetWorkingHoursByEmploymentIdParams,
      query: ProvidersModel.GetWorkingHoursByEmploymentIdQuery,
      headers: ProvidersModel.GetWorkingHoursByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetWorkingHoursByEmploymentIdResponse400,
        401: ProvidersModel.GetWorkingHoursByEmploymentIdResponse401,
        403: ProvidersModel.GetWorkingHoursByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Working hours'],
        summary: 'List of working hours for an employment',
        description:
          '__Activity name :__  GetWorkingHoursByEmploymentId  <br/> <br/>  Get the list of working hours for an employment <br/>\n',
        operationId: 'GetWorkingHoursByEmploymentId',
      },
    },
  )
  .post(
    '/providers/employers/employees/employments/:employmentId/workinghours',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostWorkingHoursByEmploymentIdParams,
      headers: ProvidersModel.PostWorkingHoursByEmploymentIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostWorkingHoursByEmploymentIdResponse400,
        401: ProvidersModel.PostWorkingHoursByEmploymentIdResponse401,
        403: ProvidersModel.PostWorkingHoursByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Working hours'],
        summary: 'Create the working hours for an employment',
        description:
          "__Activity name :__  PostWorkingHoursByEmploymentId <br/> <br/>  Create a new working hours record for an employment<br/>  Please note that so-called chain validation exists for working hours records. In other words, the time periods of records for an employment cannot overlap with each other.<br/> A new or changed startDate affects the endDate of its preceding record.<br/>  When POST-ing a new record, the startDate must be greater then the preceding record's startDate.\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
        operationId: 'PostWorkingHoursByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/yearendstatements',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetYearEndStatementsByEmploymentIdParams,
      query: ProvidersModel.GetYearEndStatementsByEmploymentIdQuery,
      headers: ProvidersModel.GetYearEndStatementsByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetYearEndStatementsByEmploymentIdResponse400,
        401: ProvidersModel.GetYearEndStatementsByEmploymentIdResponse401,
        403: ProvidersModel.GetYearEndStatementsByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Year-end statement'],
        summary: 'Year-end statements for the employment',
        description:
          '__Activity name :__ GetYearEndStatementsByEmploymentId\n\nGet a list of year-end statements (i.e. list of years for which year-end statements are available) for an employment\n',
        operationId: 'GetYearEndStatementsByEmploymentId',
      },
    },
  )
  .get(
    '/providers/employers/employees/employments/:employmentId/yearendstatements/:year',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetYearEndStatementForYearByEmploymentIdParams,
      headers: ProvidersModel.GetYearEndStatementForYearByEmploymentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetYearEndStatementForYearByEmploymentIdResponse400,
        401: ProvidersModel.GetYearEndStatementForYearByEmploymentIdResponse401,
        403: ProvidersModel.GetYearEndStatementForYearByEmploymentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Year-end statement'],
        summary: 'Download year-end statement of an employment for a year',
        description:
          '__Activity name :__ GetYearEndStatementForYearByEmploymentId\n\nDownload the year-end statement of an employment for a year.\n',
        operationId: 'GetYearEndStatementForYearByEmploymentId',
      },
    },
  )
  .get('/providers/employers/employees/notes/:noteId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetEmployeeNoteByNoteIdParams,
    query: ProvidersModel.GetEmployeeNoteByNoteIdQuery,
    headers: ProvidersModel.GetEmployeeNoteByNoteIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetEmployeeNoteByNoteIdResponse400,
      401: ProvidersModel.GetEmployeeNoteByNoteIdResponse401,
      403: ProvidersModel.GetEmployeeNoteByNoteIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employee notes'],
      summary: 'Details of an employee note',
      description: '__Activity name :__ GetEmployeeNoteByNoteId\n\nGet the details of a note\n',
      operationId: 'GetEmployeeNoteByNoteId',
    },
  })
  .put('/providers/employers/employees/notes/:noteId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PutEmployeeNoteByNoteIdParams,
    headers: ProvidersModel.PutEmployeeNoteByNoteIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.PutEmployeeNoteByNoteIdResponse400,
      401: ProvidersModel.PutEmployeeNoteByNoteIdResponse401,
      403: ProvidersModel.PutEmployeeNoteByNoteIdResponse403,
      404: t.Void(),
      409: ProvidersModel.PutEmployeeNoteByNoteIdResponse409,
      500: t.Void(),
    },
    detail: {
      tags: ['Employee notes'],
      summary: 'Edit an employee note record',
      description:
        "__Activity name :__ PutEmployeeNoteByNoteId\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding ` / metadata ` to the PUT URL.\n",
      operationId: 'PutEmployeeNoteByNoteId',
    },
  })
  .delete('/providers/employers/employees/notes/:noteId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.DeleteEmployeeNoteByNoteIdParams,
    headers: ProvidersModel.DeleteEmployeeNoteByNoteIdHeaders,
    response: {
      200: ProvidersModel.DeleteEmployeeNoteByNoteIdResponse200,
      400: ProvidersModel.DeleteEmployeeNoteByNoteIdResponse400,
      401: ProvidersModel.DeleteEmployeeNoteByNoteIdResponse401,
      403: ProvidersModel.DeleteEmployeeNoteByNoteIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employee notes'],
      summary: 'Delete an employee note record',
      description:
        '__Activity name :__ DeleteEmployeeNoteByNoteId\n\nDelete an existing note record\n',
      operationId: 'DeleteEmployeeNoteByNoteId',
    },
  })
  .get('/providers/employers/employees/partners/:partnerId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetPartnerByPartnerIdParams,
    headers: ProvidersModel.GetPartnerByPartnerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetPartnerByPartnerIdResponse400,
      401: ProvidersModel.GetPartnerByPartnerIdResponse401,
      403: ProvidersModel.GetPartnerByPartnerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Partner'],
      summary: 'Details of a single partner',
      description:
        '__Activity name :__ GetPartnerByPartnerId\n\nGet the details of a single partner\n',
      operationId: 'GetPartnerByPartnerId',
    },
  })
  .put('/providers/employers/employees/partners/:partnerId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PutPartnerByPartnerIdParams,
    headers: ProvidersModel.PutPartnerByPartnerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.PutPartnerByPartnerIdResponse400,
      401: ProvidersModel.PutPartnerByPartnerIdResponse401,
      403: ProvidersModel.PutPartnerByPartnerIdResponse403,
      404: t.Void(),
      409: ProvidersModel.PutPartnerByPartnerIdResponse409,
      500: t.Void(),
    },
    detail: {
      tags: ['Partner'],
      summary: 'Edit the details for a partner',
      description:
        "__Activity name :__ PutPartnerByPartnerId\n\n__Metadata :__  Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL.\n\nEdit the partner information\n",
      operationId: 'PutPartnerByPartnerId',
    },
  })
  .delete('/providers/employers/employees/partners/:partnerId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.DeletePartnerByPartnerIdParams,
    headers: ProvidersModel.DeletePartnerByPartnerIdHeaders,
    response: {
      200: ProvidersModel.DeletePartnerByPartnerIdResponse200,
      400: ProvidersModel.DeletePartnerByPartnerIdResponse400,
      401: ProvidersModel.DeletePartnerByPartnerIdResponse401,
      403: ProvidersModel.DeletePartnerByPartnerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Partner'],
      summary: 'Delete a specific partner record',
      description: '__Activity name :__ DeletePartnerByPartnerId\n\nDelete an existing partner\n',
      operationId: 'DeletePartnerByPartnerId',
    },
  })
  .patch('/providers/employers/employees/selfservice', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ProvidersModel.PatchEmployeeSelfServiceAccessByEmployeeIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.PatchEmployeeSelfServiceAccessByEmployeeIdResponse400,
      401: ProvidersModel.PatchEmployeeSelfServiceAccessByEmployeeIdResponse401,
      403: ProvidersModel.PatchEmployeeSelfServiceAccessByEmployeeIdResponse403,
      404: t.Void(),
      409: ProvidersModel.PatchEmployeeSelfServiceAccessByEmployeeIdResponse409,
      500: t.Void(),
    },
    detail: {
      tags: ['Employee self service'],
      summary: "Change the employee's self service (ESS) access",
      description:
        "__Activity name :__ PatchEmployeeSelfServiceAccessByEmployeeId\n\nThis endpoint allows the user to change the status of access for the employee's to ESS (Werknemer.loket).\n",
      operationId: 'PatchEmployeeSelfServiceAccessByEmployeeId',
    },
  })
  .get('/providers/employers/employees/:employeeId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetEmployeeByEmployeeIdParams,
    headers: ProvidersModel.GetEmployeeByEmployeeIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetEmployeeByEmployeeIdResponse400,
      401: ProvidersModel.GetEmployeeByEmployeeIdResponse401,
      403: ProvidersModel.GetEmployeeByEmployeeIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employee'],
      summary: 'Details of an employee',
      description:
        '__Activity name :__ GetEmployeeByEmployeeId\n\nGet the details of a single employee\n',
      operationId: 'GetEmployeeByEmployeeId',
    },
  })
  .put('/providers/employers/employees/:employeeId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PutEmployeeByEmployeeIdParams,
    headers: ProvidersModel.PutEmployeeByEmployeeIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.PutEmployeeByEmployeeIdResponse400,
      401: ProvidersModel.PutEmployeeByEmployeeIdResponse401,
      403: ProvidersModel.PutEmployeeByEmployeeIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employee'],
      summary: 'Edit the details of an employee',
      description:
        "__Activity name :__ PutEmployeeByEmployeeId\n\n\nEdit the employee details\n<br />\nPossible values for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the URL\n",
      operationId: 'PutEmployeeByEmployeeId',
    },
  })
  .get('/providers/employers/employees/:employeeId/absences', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetAbsencesByEmployeeIdParams,
    query: ProvidersModel.GetAbsencesByEmployeeIdQuery,
    headers: ProvidersModel.GetAbsencesByEmployeeIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetAbsencesByEmployeeIdResponse400,
      401: ProvidersModel.GetAbsencesByEmployeeIdResponse401,
      403: ProvidersModel.GetAbsencesByEmployeeIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Absence'],
      summary: 'List of absences for an employee',
      description:
        '__Activity name :__ GetAbsencesByEmployeeId\n\nGet a list of all absences for the given employee\n',
      operationId: 'GetAbsencesByEmployeeId',
    },
  })
  .post('/providers/employers/employees/:employeeId/absences', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PostAbsenceByEmployeeIdParams,
    headers: ProvidersModel.PostAbsenceByEmployeeIdHeaders,
    response: {
      201: t.Void(),
      400: ProvidersModel.PostAbsenceByEmployeeIdResponse400,
      401: ProvidersModel.PostAbsenceByEmployeeIdResponse401,
      403: ProvidersModel.PostAbsenceByEmployeeIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Absence'],
      summary: 'Create an Absence for an employee',
      description:
        "__Activity name :__ PostAbsenceByEmployeeId\n\n__Metadata :__  Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL. \n\nAdd an Absence (=verzuimmelding) for an employee. \n\n__Please note that if this endpoint is called succesfully both an absence (=verzuimmelding) AND one underlying absence progress (=verzuimverloop) will be created.__\n",
      operationId: 'PostAbsenceByEmployeeId',
    },
  })
  .get(
    '/providers/employers/employees/:employeeId/absences/overview',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetAbsenceOverviewByEmployeeIdParams,
      query: ProvidersModel.GetAbsenceOverviewByEmployeeIdQuery,
      headers: ProvidersModel.GetAbsenceOverviewByEmployeeIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetAbsenceOverviewByEmployeeIdResponse400,
        401: ProvidersModel.GetAbsenceOverviewByEmployeeIdResponse401,
        403: ProvidersModel.GetAbsenceOverviewByEmployeeIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Absence'],
        summary: 'Download the absence overview for an employee',
        description:
          '__Activity name :__ GetAbsenceOverviewByEmployeeId\n\nDownload the absence overview (verzuim) for a given time frame\n\n__Metadata :__ No metadata\n',
        operationId: 'GetAbsenceOverviewByEmployeeId',
      },
    },
  )
  .get('/providers/employers/employees/:employeeId/benifyurl', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetBenifyUrlByEmployeeIdParams,
    headers: ProvidersModel.GetBenifyUrlByEmployeeIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetBenifyUrlByEmployeeIdResponse400,
      401: ProvidersModel.GetBenifyUrlByEmployeeIdResponse401,
      403: ProvidersModel.GetBenifyUrlByEmployeeIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employee benefits'],
      summary: 'Get Benify URL for an employee',
      description:
        '__Activity name :__ GetBenifyUrlByEmployeeId\n\nGet a URL to access the Benify portal for an employee.\n',
      operationId: 'GetBenifyUrlByEmployeeId',
    },
  })
  .post(
    '/providers/employers/employees/:employeeId/changeaddressrequest',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostChangeAddressRequestByEmployeeIdParams,
      headers: ProvidersModel.PostChangeAddressRequestByEmployeeIdHeaders,
      response: {
        202: ProvidersModel.PostChangeAddressRequestByEmployeeIdResponse202,
        400: ProvidersModel.PostChangeAddressRequestByEmployeeIdResponse400,
        401: ProvidersModel.PostChangeAddressRequestByEmployeeIdResponse401,
        403: ProvidersModel.PostChangeAddressRequestByEmployeeIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Change address request'],
        summary: 'Start the change address workflow for an employee',
        description:
          "__Activity name:__ PostChangeAddressRequestByEmployeeId\n  \n\nAllows the user to submit a change address request. Request because this request will trigger a workflow that might require the change to be approved.\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
        operationId: 'PostChangeAddressRequestByEmployeeId',
      },
    },
  )
  .post(
    '/providers/employers/employees/:employeeId/changecontactinformationrequest',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostChangeContactInformationRequestByEmployeeIdParams,
      headers: ProvidersModel.PostChangeContactInformationRequestByEmployeeIdHeaders,
      response: {
        202: ProvidersModel.PostChangeContactInformationRequestByEmployeeIdResponse202,
        400: ProvidersModel.PostChangeContactInformationRequestByEmployeeIdResponse400,
        401: ProvidersModel.PostChangeContactInformationRequestByEmployeeIdResponse401,
        403: ProvidersModel.PostChangeContactInformationRequestByEmployeeIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Change contactinformation request'],
        summary: 'Start the change contactinformation workflow for an employee',
        description:
          '__Activity name:__ PostChangeContactInformationRequestByEmployeeId\n  \n\nAllows the user to submit a change contactinformation request. Request because this request will trigger a workflow that might require the change to be approved.\n',
        operationId: 'PostChangeContactInformationRequestByEmployeeId',
      },
    },
  )
  .get('/providers/employers/employees/:employeeId/children', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetChildrenByEmployeeIdParams,
    query: ProvidersModel.GetChildrenByEmployeeIdQuery,
    headers: ProvidersModel.GetChildrenByEmployeeIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetChildrenByEmployeeIdResponse400,
      401: ProvidersModel.GetChildrenByEmployeeIdResponse401,
      403: ProvidersModel.GetChildrenByEmployeeIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Child'],
      summary: 'List of children for an employee',
      description:
        '__Activity name :__ GetChildrenByEmployeeId\n\n\n Get the list of children of the employee\n',
      operationId: 'GetChildrenByEmployeeId',
    },
  })
  .post('/providers/employers/employees/:employeeId/children', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PostChildByEmployeeIdParams,
    headers: ProvidersModel.PostChildByEmployeeIdHeaders,
    response: {
      201: t.Void(),
      400: ProvidersModel.PostChildByEmployeeIdResponse400,
      401: ProvidersModel.PostChildByEmployeeIdResponse401,
      403: ProvidersModel.PostChildByEmployeeIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Child'],
      summary: 'Create an child for an employee',
      description:
        "__Activity name :__ PostChildByEmployeeId\n\n__Metadata :__  Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL. \n\nAdd a child for an employee\n",
      operationId: 'PostChildByEmployeeId',
    },
  })
  .get(
    '/providers/employers/employees/:employeeId/citizenservicenumber',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetCitizenServiceNumberByEmployeeIdParams,
      headers: ProvidersModel.GetCitizenServiceNumberByEmployeeIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetCitizenServiceNumberByEmployeeIdResponse400,
        401: ProvidersModel.GetCitizenServiceNumberByEmployeeIdResponse401,
        403: ProvidersModel.GetCitizenServiceNumberByEmployeeIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Employee'],
        summary: 'Citizen service number of an employee',
        description:
          '__Activity name :__ GetCitizenServiceNumberByEmployeeId\n\nGet the citizen service number of an employee. BSN is separately authorized in Loket and is therefore designed to have its own activities.\n',
        operationId: 'GetCitizenServiceNumberByEmployeeId',
      },
    },
  )
  .put(
    '/providers/employers/employees/:employeeId/citizenservicenumber',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutCitizenServiceNumberByEmployeeIdParams,
      headers: ProvidersModel.PutCitizenServiceNumberByEmployeeIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutCitizenServiceNumberByEmployeeIdResponse400,
        401: ProvidersModel.PutCitizenServiceNumberByEmployeeIdResponse401,
        403: ProvidersModel.PutCitizenServiceNumberByEmployeeIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Employee'],
        summary: 'Update the citizen service number of an employee',
        description:
          '__Activity name :__ PutCitizenServiceNumberByEmployeeId\n\nUpdate the citizen service number of an employee.  BSN is separately authorized in Loket and is therefore designed to have its own activities.\n',
        operationId: 'PutCitizenServiceNumberByEmployeeId',
      },
    },
  )
  .get('/providers/employers/employees/:employeeId/contacts', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetContactsByEmployeeIdParams,
    query: ProvidersModel.GetContactsByEmployeeIdQuery,
    headers: ProvidersModel.GetContactsByEmployeeIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetContactsByEmployeeIdResponse400,
      401: ProvidersModel.GetContactsByEmployeeIdResponse401,
      403: ProvidersModel.GetContactsByEmployeeIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Contact'],
      summary: 'List of contacts for an employee',
      description:
        '__Activity name :__ GetContactsByEmployeeId\n\nGet list of contacts for an employee\n',
      operationId: 'GetContactsByEmployeeId',
    },
  })
  .post('/providers/employers/employees/:employeeId/contacts', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PostContactByEmployeeIdParams,
    headers: ProvidersModel.PostContactByEmployeeIdHeaders,
    response: {
      201: t.Void(),
      400: ProvidersModel.PostContactByEmployeeIdResponse400,
      401: ProvidersModel.PostContactByEmployeeIdResponse401,
      403: ProvidersModel.PostContactByEmployeeIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Contact'],
      summary: 'Create a contact for an employee',
      description:
        "__Activity name :__ PostContactByEmployeeId\n\n__Metadata :__  Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ No default values\n\nCreate a new contact for an employee\n",
      operationId: 'PostContactByEmployeeId',
    },
  })
  .get(
    '/providers/employers/employees/:employeeId/customfields',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetEmployeeCustomFieldssByEmployeeIdParams,
      query: ProvidersModel.GetEmployeeCustomFieldssByEmployeeIdQuery,
      headers: ProvidersModel.GetEmployeeCustomFieldssByEmployeeIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetEmployeeCustomFieldssByEmployeeIdResponse400,
        401: ProvidersModel.GetEmployeeCustomFieldssByEmployeeIdResponse401,
        403: ProvidersModel.GetEmployeeCustomFieldssByEmployeeIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Employee custom field'],
        summary: 'List employee custom fields for an employee',
        description:
          '__Activity name :__ GetEmployeeCustomFieldsByEmployeeId\n\nGet a list of the custom fields for an employee.\n\n__Note:__ custom fields are user defined at the employer level.\n',
        operationId: 'GetEmployeeCustomFieldssByEmployeeId',
      },
    },
  )
  .post('/providers/employers/employees/:employeeId/customfields', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PostEmployeeCustomFieldByEmployeeIdParams,
    headers: ProvidersModel.PostEmployeeCustomFieldByEmployeeIdHeaders,
    response: {
      201: t.Void(),
      400: ProvidersModel.PostEmployeeCustomFieldByEmployeeIdResponse400,
      401: ProvidersModel.PostEmployeeCustomFieldByEmployeeIdResponse401,
      403: ProvidersModel.PostEmployeeCustomFieldByEmployeeIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employee custom field'],
      summary: 'Add an employee custom field for an employee',
      description:
        "__Activity name :__ PostEmployeeCustomFieldByEmployeeId\n\n__Metadata:__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n",
      operationId: 'PostEmployeeCustomFieldByEmployeeId',
    },
  })
  .get(
    '/providers/employers/employees/:employeeId/educations',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetEducationsByEmployeeIdParams,
      query: ProvidersModel.GetEducationsByEmployeeIdQuery,
      headers: ProvidersModel.GetEducationsByEmployeeIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetEducationsByEmployeeIdResponse400,
        401: ProvidersModel.GetEducationsByEmployeeIdResponse401,
        403: ProvidersModel.GetEducationsByEmployeeIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Education'],
        summary: 'List of educations for an employee',
        description:
          '__Activity name :__ GetEducationsByEmployeeId\n\nGet list of educations for an employee\n',
        operationId: 'GetEducationsByEmployeeId',
      },
    },
  )
  .post('/providers/employers/employees/:employeeId/educations', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PostEducationByEmployeeIdParams,
    headers: ProvidersModel.PostEducationByEmployeeIdHeaders,
    response: {
      201: t.Void(),
      400: ProvidersModel.PostEducationByEmployeeIdResponse400,
      401: ProvidersModel.PostEducationByEmployeeIdResponse401,
      403: ProvidersModel.PostEducationByEmployeeIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Education'],
      summary: 'Create a education for an employee',
      description:
        "__Activity name :__ PostEducationByEmployeeId\n\n__Metadata :__  Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ No default values\n\nCreate a new education for an employee\n",
      operationId: 'PostEducationByEmployeeId',
    },
  })
  .get(
    '/providers/employers/employees/:employeeId/employments',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetEmploymentsByEmployeeIdParams,
      query: ProvidersModel.GetEmploymentsByEmployeeIdQuery,
      headers: ProvidersModel.GetEmploymentsByEmployeeIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetEmploymentsByEmployeeIdResponse400,
        401: ProvidersModel.GetEmploymentsByEmployeeIdResponse401,
        403: ProvidersModel.GetEmploymentsByEmployeeIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Employment'],
        summary: 'List of employments for an employee',
        description:
          '__Activity name :__ GetEmploymentsByEmployeeId\n\nGet the list of employments for an employee\n',
        operationId: 'GetEmploymentsByEmployeeId',
      },
    },
  )
  .post('/providers/employers/employees/:employeeId/employments', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PostEmploymentByEmployeeIdParams,
    headers: ProvidersModel.PostEmploymentByEmployeeIdHeaders,
    response: {
      201: t.Void(),
      400: ProvidersModel.PostEmploymentByEmployeeIdResponse400,
      401: ProvidersModel.PostEmploymentByEmployeeIdResponse401,
      403: ProvidersModel.PostEmploymentByEmployeeIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Create employment'],
      summary: 'Create employment for existing employee',
      description:
        '__Activity name :__ PostEmploymentByEmployeeId\n\nCreate an additional employment for an already existing employee.\n\nPlease note that the creation of an Employment is not RESTful by design.\n\nIn Loket, when a new Employee is created it will have to be created including its underlying Employment and its accessory resources. This specific endpoint is relevant in the following scenario: there is already an Employee with at least one Employment, and one wishes to create an additional Employment for that currently existing Employee. When successfully calling this endpoint, an Employment with its accessory resources will be created.\n\n__Metadata :__ \n* Possible options (metadata) for generic fields of the type "metadata" can be acquired (GET) by adding `/metadata` to the URL.\n* Possible options dependent on a specific payrollAdministration can be acquired by adding `/metadata/payrolladministration/{payrollAdministrationId}` to the url.\n* Possible options for payGrade can be acquired by adding `metadata/payrolladministration/{payrollAdministrationId}/payscale/{payScaleKey}` to the url.\n\nA `payGrade` has time based values dictating the wage for a given period. These values can be acquired by performing another metadata request by adding `/metadata/payrolladministration/{payrollAdministrationId}/payscale/{payScaleKey}/paygrade/{payGradeKey}` to the url. This endpoint has the optional parameter "date" that may be used to specifying a measure date.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults` to the URL. \n\n        \nDefault values that are dependent on the selected payroll administration can be acquired by adding `../providers/employers/employees/employments/defaults/payrolladministration/{payrollAdministrationId}` to the URL.\n\n__NonPayrollAdministrations__ For nonPayrollAdministrations the equivalent metaData-endpoints are also available as described above.  Also, a defaults endpoint is available for the nonPayrollAdministration.  Please note that this requires `../nonpayrolladministrations/{nonPayrollAdministrationId}` in the path.\n',
      operationId: 'PostEmploymentByEmployeeId',
    },
  })
  .get('/providers/employers/employees/:employeeId/notes', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetEmployeeNotesByEmployeeIdParams,
    query: ProvidersModel.GetEmployeeNotesByEmployeeIdQuery,
    headers: ProvidersModel.GetEmployeeNotesByEmployeeIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetEmployeeNotesByEmployeeIdResponse400,
      401: ProvidersModel.GetEmployeeNotesByEmployeeIdResponse401,
      403: ProvidersModel.GetEmployeeNotesByEmployeeIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employee notes'],
      summary: 'Get a list of notes for an employee.',
      description:
        '__Activity name :__ GetEmployeeNotesByEmployeeId\n\nGet a list of notes, available for the user, for the employee. \n',
      operationId: 'GetEmployeeNotesByEmployeeId',
    },
  })
  .post('/providers/employers/employees/:employeeId/notes', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PostEmployeeNoteByEmployeeIdParams,
    headers: ProvidersModel.PostEmployeeNoteByEmployeeIdHeaders,
    response: {
      201: t.Void(),
      400: ProvidersModel.PostEmployeeNoteByEmployeeIdResponse400,
      401: ProvidersModel.PostEmployeeNoteByEmployeeIdResponse401,
      403: ProvidersModel.PostEmployeeNoteByEmployeeIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employee notes'],
      summary: 'Add a note for an employee',
      description:
        "__Activity name :__ PostEmployeeNoteByEmployeeId\n\n__Metadata:__ Possible options for fields of the type 'metadata' can be acquired(GET)by adding `/metadata` to the POST URL.\n\n__Defaults:__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
      operationId: 'PostEmployeeNoteByEmployeeId',
    },
  })
  .get(
    '/providers/employers/employees/:employeeId/occupationaldisabilities',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetOccupationalDisabilitiesByEmployeeIdParams,
      query: ProvidersModel.GetOccupationalDisabilitiesByEmployeeIdQuery,
      headers: ProvidersModel.GetOccupationalDisabilitiesByEmployeeIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetOccupationalDisabilitiesByEmployeeIdResponse400,
        401: ProvidersModel.GetOccupationalDisabilitiesByEmployeeIdResponse401,
        403: ProvidersModel.GetOccupationalDisabilitiesByEmployeeIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Occupational disability'],
        summary: 'List of occupational disabilities for an employee',
        description:
          '__Activity name :__ GetOccupationalDisabilitiesByEmployeeId\n\nGet the list of occupational disabilities for an employee. This endpoint returns occupational disability information regarding the Occupational Disability Insurance Act (WAO) and Work Capacity Act (WIA).\n',
        operationId: 'GetOccupationalDisabilitiesByEmployeeId',
      },
    },
  )
  .get('/providers/employers/employees/:employeeId/partners', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetPartnersByEmployeeIdParams,
    query: ProvidersModel.GetPartnersByEmployeeIdQuery,
    headers: ProvidersModel.GetPartnersByEmployeeIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetPartnersByEmployeeIdResponse400,
      401: ProvidersModel.GetPartnersByEmployeeIdResponse401,
      403: ProvidersModel.GetPartnersByEmployeeIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Partner'],
      summary: 'List of partners for an employee',
      description:
        '__Activity name :__ GetPartnersByEmployeeId\n\nGet the list of partners of the employee\n',
      operationId: 'GetPartnersByEmployeeId',
    },
  })
  .post('/providers/employers/employees/:employeeId/partners', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PostPartnerByEmployeeIdParams,
    headers: ProvidersModel.PostPartnerByEmployeeIdHeaders,
    response: {
      201: t.Void(),
      400: ProvidersModel.PostPartnerByEmployeeIdResponse400,
      401: ProvidersModel.PostPartnerByEmployeeIdResponse401,
      403: ProvidersModel.PostPartnerByEmployeeIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Partner'],
      summary: 'Create the partner for an employee',
      description:
        "__Activity name :__ PostPartnerByEmployeeId\n\n__Metadata :__  Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__  Default values for a new object can be acquired by adding `/defaults' to the POST URL. \n\nCreate the partner for an employee\n",
      operationId: 'PostPartnerByEmployeeId',
    },
  })
  .get('/providers/employers/employees/:employeeId/photo', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetEmployeePhotoByEmployeeIdParams,
    headers: ProvidersModel.GetEmployeePhotoByEmployeeIdHeaders,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: ProvidersModel.GetEmployeePhotoByEmployeeIdResponse401,
      403: ProvidersModel.GetEmployeePhotoByEmployeeIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employee'],
      summary: 'Photo of an employee',
      description:
        '__Activity name :__ GetEmployeePhotoByEmployeeId\n\nPhoto of the employee to use as an avatar/profile picture\n\n__Caching:__ This resource changes very infrequently and can be cached for a longer time.\n',
      operationId: 'GetEmployeePhotoByEmployeeId',
    },
  })
  .post('/providers/employers/employees/:employeeId/photo', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PostEmployeePhotoByEmployeeIdParams,
    headers: ProvidersModel.PostEmployeePhotoByEmployeeIdHeaders,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: ProvidersModel.PostEmployeePhotoByEmployeeIdResponse401,
      403: ProvidersModel.PostEmployeePhotoByEmployeeIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employee'],
      summary: 'Post employee photo',
      description:
        '__Activity name :__ PostEmployeePhotoByEmployeeId\n\nPhoto of the employee to use as an avatar/profile picture\n',
      operationId: 'PostEmployeePhotoByEmployeeId',
    },
  })
  .delete('/providers/employers/employees/:employeeId/photo', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.DeleteEmployeePhotoByEmployeeIdParams,
    headers: ProvidersModel.DeleteEmployeePhotoByEmployeeIdHeaders,
    response: {
      200: ProvidersModel.DeleteEmployeePhotoByEmployeeIdResponse200,
      400: ProvidersModel.DeleteEmployeePhotoByEmployeeIdResponse400,
      401: ProvidersModel.DeleteEmployeePhotoByEmployeeIdResponse401,
      403: ProvidersModel.DeleteEmployeePhotoByEmployeeIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employee'],
      summary: 'Delete employee photo',
      description:
        '__Activity name :__ DeleteEmployeePhotoByEmployeeId\n\nPhoto of the employee to use as an avatar/profile picture\n',
      operationId: 'DeleteEmployeePhotoByEmployeeId',
    },
  })
  .get('/providers/employers/employees/:employeeId/photo/:version', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetEmployeePhotoByEmployeeIdAndVersionParams,
    headers: ProvidersModel.GetEmployeePhotoByEmployeeIdAndVersionHeaders,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: ProvidersModel.GetEmployeePhotoByEmployeeIdAndVersionResponse401,
      403: ProvidersModel.GetEmployeePhotoByEmployeeIdAndVersionResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employee'],
      summary: 'Photo of an employee',
      description:
        '__Activity name :__ GetEmployeePhotoByEmployeeIdAndVersion\n\nPhoto of the employee to use as an avatar/profile picture\n\n__Caching:__ This resource changes very infrequently and can be cached for a longer time.\n',
      operationId: 'GetEmployeePhotoByEmployeeIdAndVersion',
    },
  })
  .patch(
    '/providers/employers/employees/:employeeId/revokeEmployeeSelfServiceAccess',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PatchRevokeEmployeeSelfServiceAccessByEmployeeIdParams,
      headers: ProvidersModel.PatchRevokeEmployeeSelfServiceAccessByEmployeeIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PatchRevokeEmployeeSelfServiceAccessByEmployeeIdResponse400,
        401: ProvidersModel.PatchRevokeEmployeeSelfServiceAccessByEmployeeIdResponse401,
        403: ProvidersModel.PatchRevokeEmployeeSelfServiceAccessByEmployeeIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PatchRevokeEmployeeSelfServiceAccessByEmployeeIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Employee'],
        summary: 'Set the date on which to revoke ESS access',
        description:
          "__Activity name :__ PatchRevokeEmployeeSelfServiceAccessByEmployeeId\n\nThis endpoint allows the user to set the 'revokeEmployeeSelfServiceAccessOn'. This date indicates on what day the access to WerknemerLoket (Employee Self Service) will be revoked (this is done by scheduled tasks that run during the night). This is particularly useful for situations where for example the employer wants to restrict access at a specific date in the future, for example 1st of May in the next year.\n\nThe value may be set to NULL and thus clearing the date on which access would be revoked. Please note that this endpoint will not automatically 'unblock' an Employee, as that would require a specific action.\n",
        operationId: 'PatchRevokeEmployeeSelfServiceAccessByEmployeeId',
      },
    },
  )
  .get(
    '/providers/employers/employees/:employeeId/selfservice',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetEmployeeSelfServiceByEmployeeIdParams,
      query: ProvidersModel.GetEmployeeSelfServiceByEmployeeIdQuery,
      headers: ProvidersModel.GetEmployeeSelfServiceByEmployeeIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetEmployeeSelfServiceByEmployeeIdResponse400,
        401: ProvidersModel.GetEmployeeSelfServiceByEmployeeIdResponse401,
        403: ProvidersModel.GetEmployeeSelfServiceByEmployeeIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Employee self service'],
        summary: 'Details of and employees self service portal status',
        description:
          '__Activity name :__ GetEmployeeSelfServiceByEmployeeId\n\nGet the details of an employee with regards to ESS access\n',
        operationId: 'GetEmployeeSelfServiceByEmployeeId',
      },
    },
  )
  .get('/providers/employers/functions/:functionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetFunctionByFunctionIdParams,
    headers: ProvidersModel.GetFunctionByFunctionIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetFunctionByFunctionIdResponse400,
      401: ProvidersModel.GetFunctionByFunctionIdResponse401,
      403: ProvidersModel.GetFunctionByFunctionIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Functions'],
      summary: 'Details of a function',
      description: '__Activity name:__ GetFunctionByFunctionId\n\nGet the details of function\n',
      operationId: 'GetFunctionByFunctionId',
    },
  })
  .put('/providers/employers/functions/:functionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PutFunctionByFunctionIdParams,
    headers: ProvidersModel.PutFunctionByFunctionIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.PutFunctionByFunctionIdResponse400,
      401: ProvidersModel.PutFunctionByFunctionIdResponse401,
      403: ProvidersModel.PutFunctionByFunctionIdResponse403,
      404: t.Void(),
      409: ProvidersModel.PutFunctionByFunctionIdResponse409,
      500: t.Void(),
    },
    detail: {
      tags: ['Functions'],
      summary: 'Edit the details of a function',
      description:
        '__Activity name:__ PutFunctionByFunctionId\n\nEdit the details for a function\n\n__Metadata:__ No metadata\n',
      operationId: 'PutFunctionByFunctionId',
    },
  })
  .get('/providers/employers/lastmodifiedversionnumbers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ProvidersModel.GetEmployerLastModifiedVersionNumbersByUserQuery,
    headers: ProvidersModel.GetEmployerLastModifiedVersionNumbersByUserHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetEmployerLastModifiedVersionNumbersByUserResponse400,
      401: ProvidersModel.GetEmployerLastModifiedVersionNumbersByUserResponse401,
      403: ProvidersModel.GetEmployerLastModifiedVersionNumbersByUserResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Last modified version numbers'],
      summary: 'List of employer last modified version numbers',
      description:
        "__Activity name :__ GetEmployerLastModifiedVersionNumbersByUser\n\n**What does the 'last modified' version number reflect**\n\nThe sequence number of an employer is a sequential number that reflects whether any changes have occurred in any of its UNDERLYING employments.\n\nMore precisely, it reflects the sequence number after the latest change of any database record that relates to an employment within this employer.   What we consider to be 'underlying' employment data is based on a predefined set of tables, and of course given id.  This predefined set of tables can be found [here](../TablesLastModifiedVersionNumber.xlsx)\n\nThe scope of this predefined set is to represent 'static' employment data (vaste gegevens), and thus excludes payroll period data (variabele gegevens).\n\n**When to use**\n\nThis endpoint is most useful for integrations that regularly synchronize Loket employment data with another system.  As there are no webhooks available, in practice these integrations would need to regularly poll all data to see whether there any changes in the employment data.  The most elementary approach of getting all employment data every time you sync acquires a LOT of calls, in some cases even millions per day.  Even though we can handle quite a lot, this is not always the desired way for both client and server. Hence, this endpoint enables an alternative solution to set up such an integration.\n\n**How to use**\n\nWith every update (including additions and deletions) the version number will increase. I.e. the version number will NEVER decrease over time.  (Please note this is not only true within the context of a single employer (or any other entity) but applies to all changes in the database).\nConsequently, in practice one would use this endpoint to check if any empLoyer version numbers have increased by applying the filter query parameter to the version field, for example `?filter=version gt 70429274`.\n\n*Recommended usage*\n\n* Perform your regular synchronization of static employment data\n* Store the highest version number, for which you have now processed all changes. (You may use the following parameter to do this `?orderBy=-lastModifiedVersionNumber` )\n* Next time you want to perform synchronization. Call this endpoint with parameter `?filter=lastModifiedVersionNumber gt {{YourVersionNumber}}`\n* Only get employment information for employers that are included in that filtered list. (exclude all other employers as you already know there have been no changes since the last synchronization)\n",
      operationId: 'GetEmployerLastModifiedVersionNumbersByUser',
    },
  })
  .get(
    '/providers/employers/leavePolicies/agebasedleave/:ageBasedLeaveId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetAgeBasedLeaveByAgeBasedLeaveIdParams,
      query: ProvidersModel.GetAgeBasedLeaveByAgeBasedLeaveIdQuery,
      headers: ProvidersModel.GetAgeBasedLeaveByAgeBasedLeaveIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetAgeBasedLeaveByAgeBasedLeaveIdResponse400,
        401: ProvidersModel.GetAgeBasedLeaveByAgeBasedLeaveIdResponse401,
        403: ProvidersModel.GetAgeBasedLeaveByAgeBasedLeaveIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Leave policy'],
        summary: 'An age based leave record',
        description:
          '__Activity name :__ GetAgeBasedLeaveByAgeBasedLeaveId\n\nReturns one leave age based leave record',
        operationId: 'GetAgeBasedLeaveByAgeBasedLeaveId',
      },
    },
  )
  .put(
    '/providers/employers/leavePolicies/agebasedleave/:ageBasedLeaveId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutAgeBasedLeaveByAgeBasedLeaveIdParams,
      headers: ProvidersModel.PutAgeBasedLeaveByAgeBasedLeaveIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutAgeBasedLeaveByAgeBasedLeaveIdResponse400,
        401: ProvidersModel.PutAgeBasedLeaveByAgeBasedLeaveIdResponse401,
        403: ProvidersModel.PutAgeBasedLeaveByAgeBasedLeaveIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutAgeBasedLeaveByAgeBasedLeaveIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Leave policy'],
        summary: 'Edit the details of an age based leave',
        description:
          '__Activity name :__ PutAgeBasedLeaveByAgeBasedLeaveId\n\nEdit the details of an age based leave record\n',
        operationId: 'PutAgeBasedLeaveByAgeBasedLeaveId',
      },
    },
  )
  .delete(
    '/providers/employers/leavePolicies/agebasedleave/:ageBasedLeaveId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteAgeBasedLeaveByAgeBasedLeaveIdParams,
      headers: ProvidersModel.DeleteAgeBasedLeaveByAgeBasedLeaveIdHeaders,
      response: {
        200: ProvidersModel.DeleteAgeBasedLeaveByAgeBasedLeaveIdResponse200,
        400: ProvidersModel.DeleteAgeBasedLeaveByAgeBasedLeaveIdResponse400,
        401: ProvidersModel.DeleteAgeBasedLeaveByAgeBasedLeaveIdResponse401,
        403: ProvidersModel.DeleteAgeBasedLeaveByAgeBasedLeaveIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Leave policy'],
        summary: 'Delete an age based leave record',
        description:
          '__Activity name :__ DeleteAgeBasedLeaveByAgeBasedLeaveId\n\nDelete an age based leave record\n',
        operationId: 'DeleteAgeBasedLeaveByAgeBasedLeaveId',
      },
    },
  )
  .get(
    '/providers/employers/leavePolicies/wagebasedleave/:wageBasedLeaveId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetWageBasedLeaveByWageBasedLeaveIdParams,
      query: ProvidersModel.GetWageBasedLeaveByWageBasedLeaveIdQuery,
      headers: ProvidersModel.GetWageBasedLeaveByWageBasedLeaveIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetWageBasedLeaveByWageBasedLeaveIdResponse400,
        401: ProvidersModel.GetWageBasedLeaveByWageBasedLeaveIdResponse401,
        403: ProvidersModel.GetWageBasedLeaveByWageBasedLeaveIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Leave policy'],
        summary: 'A wage based leave record',
        description:
          '__Activity name :__ GetWageBasedLeaveByAgeBasedLeaveId\n\nReturns one leave wage based leave record',
        operationId: 'GetWageBasedLeaveByWageBasedLeaveId',
      },
    },
  )
  .put(
    '/providers/employers/leavePolicies/wagebasedleave/:wageBasedLeaveId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutWageBasedLeaveByWageBasedLeaveIdParams,
      headers: ProvidersModel.PutWageBasedLeaveByWageBasedLeaveIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutWageBasedLeaveByWageBasedLeaveIdResponse400,
        401: ProvidersModel.PutWageBasedLeaveByWageBasedLeaveIdResponse401,
        403: ProvidersModel.PutWageBasedLeaveByWageBasedLeaveIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutWageBasedLeaveByWageBasedLeaveIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Leave policy'],
        summary: 'Edit the details of a wage based leave',
        description:
          '__Activity name :__ PutWageBasedLeaveByWageBasedLeaveId\n\nEdit the details of a wage based leave record\n',
        operationId: 'PutWageBasedLeaveByWageBasedLeaveId',
      },
    },
  )
  .delete(
    '/providers/employers/leavePolicies/wagebasedleave/:wageBasedLeaveId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteWageBasedLeaveByWageBasedLeaveIdParams,
      headers: ProvidersModel.DeleteWageBasedLeaveByWageBasedLeaveIdHeaders,
      response: {
        200: ProvidersModel.DeleteWageBasedLeaveByWageBasedLeaveIdResponse200,
        400: ProvidersModel.DeleteWageBasedLeaveByWageBasedLeaveIdResponse400,
        401: ProvidersModel.DeleteWageBasedLeaveByWageBasedLeaveIdResponse401,
        403: ProvidersModel.DeleteWageBasedLeaveByWageBasedLeaveIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Leave policy'],
        summary: 'Delete a wage based leave record',
        description:
          '__Activity name :__ DeleteWageBasedLeaveByWageBasedLeaveId\n\nDelete a wage based leave record\n',
        operationId: 'DeleteWageBasedLeaveByWageBasedLeaveId',
      },
    },
  )
  .get(
    '/providers/employers/leavePolicies/yearsofservicebasedleave/:yearsOfServiceBasedLeaveId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetYearsOfServiceBasedLeaveByYearsOfServiceBasedLeaveIdParams,
      query: ProvidersModel.GetYearsOfServiceBasedLeaveByYearsOfServiceBasedLeaveIdQuery,
      headers: ProvidersModel.GetYearsOfServiceBasedLeaveByYearsOfServiceBasedLeaveIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetYearsOfServiceBasedLeaveByYearsOfServiceBasedLeaveIdResponse400,
        401: ProvidersModel.GetYearsOfServiceBasedLeaveByYearsOfServiceBasedLeaveIdResponse401,
        403: ProvidersModel.GetYearsOfServiceBasedLeaveByYearsOfServiceBasedLeaveIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Leave policy'],
        summary: 'A years of service based leave record',
        description:
          '__Activity name :__ GetYearsOfServiceBasedLeaveByYearsOfServiceBasedLeaveId\n\nReturns one leave years of service based leave record',
        operationId: 'GetYearsOfServiceBasedLeaveByYearsOfServiceBasedLeaveId',
      },
    },
  )
  .put(
    '/providers/employers/leavePolicies/yearsofservicebasedleave/:yearsOfServiceBasedLeaveId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutYearsOFServiceBasedLeaveByYearsOfServiceBasedLeaveIdParams,
      headers: ProvidersModel.PutYearsOFServiceBasedLeaveByYearsOfServiceBasedLeaveIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutYearsOFServiceBasedLeaveByYearsOfServiceBasedLeaveIdResponse400,
        401: ProvidersModel.PutYearsOFServiceBasedLeaveByYearsOfServiceBasedLeaveIdResponse401,
        403: ProvidersModel.PutYearsOFServiceBasedLeaveByYearsOfServiceBasedLeaveIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutYearsOFServiceBasedLeaveByYearsOfServiceBasedLeaveIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Leave policy'],
        summary: 'Edit the details of a years of service based leave',
        description:
          '__Activity name :__ PutYearsOFServiceBasedLeaveByYearsOfServiceBasedLeaveId\n\nEdit the details of a years of service based leave record\n',
        operationId: 'PutYearsOFServiceBasedLeaveByYearsOfServiceBasedLeaveId',
      },
    },
  )
  .delete(
    '/providers/employers/leavePolicies/yearsofservicebasedleave/:yearsOfServiceBasedLeaveId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteYearsOfServiceBasedLeaveByYearsOfServiceBasedLeaveIdParams,
      headers: ProvidersModel.DeleteYearsOfServiceBasedLeaveByYearsOfServiceBasedLeaveIdHeaders,
      response: {
        200: ProvidersModel.DeleteYearsOfServiceBasedLeaveByYearsOfServiceBasedLeaveIdResponse200,
        400: ProvidersModel.DeleteYearsOfServiceBasedLeaveByYearsOfServiceBasedLeaveIdResponse400,
        401: ProvidersModel.DeleteYearsOfServiceBasedLeaveByYearsOfServiceBasedLeaveIdResponse401,
        403: ProvidersModel.DeleteYearsOfServiceBasedLeaveByYearsOfServiceBasedLeaveIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Leave policy'],
        summary: 'Delete an years of service based leave record',
        description:
          '__Activity name :__ DeleteYearsOfServiceBasedLeaveByYearsOfServiceBasedLeaveId\n\nDelete an years of service based leave record\n',
        operationId: 'DeleteYearsOfServiceBasedLeaveByYearsOfServiceBasedLeaveId',
      },
    },
  )
  .get('/providers/employers/leavePolicies/:leavePolicyId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetLeavePolicyByLeavePolicyIdParams,
    query: ProvidersModel.GetLeavePolicyByLeavePolicyIdQuery,
    headers: ProvidersModel.GetLeavePolicyByLeavePolicyIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetLeavePolicyByLeavePolicyIdResponse400,
      401: ProvidersModel.GetLeavePolicyByLeavePolicyIdResponse401,
      403: ProvidersModel.GetLeavePolicyByLeavePolicyIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Leave policy'],
      summary: 'A single leave policy',
      description: '__Activity name :__ GetLeavePolicyByLeavePolicyId\n\nReturns one leave policy',
      operationId: 'GetLeavePolicyByLeavePolicyId',
    },
  })
  .put('/providers/employers/leavePolicies/:leavePolicyId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PutLeavePolicyByLeavePolicyIdParams,
    headers: ProvidersModel.PutLeavePolicyByLeavePolicyIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.PutLeavePolicyByLeavePolicyIdResponse400,
      401: ProvidersModel.PutLeavePolicyByLeavePolicyIdResponse401,
      403: ProvidersModel.PutLeavePolicyByLeavePolicyIdResponse403,
      404: t.Void(),
      409: ProvidersModel.PutLeavePolicyByLeavePolicyIdResponse409,
      500: t.Void(),
    },
    detail: {
      tags: ['Leave policy'],
      summary: 'Edit the details of a leave policy',
      description:
        '__Activity name :__ PutLeavePolicyByLeavePolicyId\n\nEdit the details of a leave policy\n',
      operationId: 'PutLeavePolicyByLeavePolicyId',
    },
  })
  .delete('/providers/employers/leavePolicies/:leavePolicyId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.DeleteLeavePolicyByLeavePolicyIdParams,
    headers: ProvidersModel.DeleteLeavePolicyByLeavePolicyIdHeaders,
    response: {
      200: ProvidersModel.DeleteLeavePolicyByLeavePolicyIdResponse200,
      400: ProvidersModel.DeleteLeavePolicyByLeavePolicyIdResponse400,
      401: ProvidersModel.DeleteLeavePolicyByLeavePolicyIdResponse401,
      403: ProvidersModel.DeleteLeavePolicyByLeavePolicyIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Leave policy'],
      summary: 'Delete a leave policy',
      description:
        '__Activity name :__ DeleteLeavePolicyByLeavePolicyId\n\nDelete a Leave policy\n',
      operationId: 'DeleteLeavePolicyByLeavePolicyId',
    },
  })
  .get(
    '/providers/employers/leavePolicies/:leavePolicyId/agebasedleave',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetAgeBasedLeaveByLeavePolicyIdParams,
      query: ProvidersModel.GetAgeBasedLeaveByLeavePolicyIdQuery,
      headers: ProvidersModel.GetAgeBasedLeaveByLeavePolicyIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetAgeBasedLeaveByLeavePolicyIdResponse400,
        401: ProvidersModel.GetAgeBasedLeaveByLeavePolicyIdResponse401,
        403: ProvidersModel.GetAgeBasedLeaveByLeavePolicyIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Leave policy'],
        summary: 'Age based leave',
        description:
          '__Activity name :__ GetAgeBasedLeaveByLeavePolicyId <br/>  <br/>  Returns the age based leave for the given leave policy.\n',
        operationId: 'GetAgeBasedLeaveByLeavePolicyId',
      },
    },
  )
  .post(
    '/providers/employers/leavePolicies/:leavePolicyId/agebasedleave',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostAgeBasedLeaveByLeavePolicyIdParams,
      headers: ProvidersModel.PostAgeBasedLeaveByLeavePolicyIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostAgeBasedLeaveByLeavePolicyIdResponse400,
        401: ProvidersModel.PostAgeBasedLeaveByLeavePolicyIdResponse401,
        403: ProvidersModel.PostAgeBasedLeaveByLeavePolicyIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Leave policy'],
        summary: 'Create an age based leave record',
        description:
          '__Activity name :__ PostAgeBasedLeaveByLeavePolicyId\n\nAdd an age based leave \n',
        operationId: 'PostAgeBasedLeaveByLeavePolicyId',
      },
    },
  )
  .get(
    '/providers/employers/leavePolicies/:leavePolicyId/wagebasedleave',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetWageBasedLeaveByLeavePolicyIdParams,
      query: ProvidersModel.GetWageBasedLeaveByLeavePolicyIdQuery,
      headers: ProvidersModel.GetWageBasedLeaveByLeavePolicyIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetWageBasedLeaveByLeavePolicyIdResponse400,
        401: ProvidersModel.GetWageBasedLeaveByLeavePolicyIdResponse401,
        403: ProvidersModel.GetWageBasedLeaveByLeavePolicyIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Leave policy'],
        summary: 'Wage based leave',
        description:
          '__Activity name :__ GetWageBasedLeaveByLeavePolicyId <br/>  <br/>  Returns the wage based leave for the given leave policy.\n',
        operationId: 'GetWageBasedLeaveByLeavePolicyId',
      },
    },
  )
  .post(
    '/providers/employers/leavePolicies/:leavePolicyId/wagebasedleave',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostWageBasedLeaveByLeavePolicyIdParams,
      headers: ProvidersModel.PostWageBasedLeaveByLeavePolicyIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostWageBasedLeaveByLeavePolicyIdResponse400,
        401: ProvidersModel.PostWageBasedLeaveByLeavePolicyIdResponse401,
        403: ProvidersModel.PostWageBasedLeaveByLeavePolicyIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Leave policy'],
        summary: 'Create a wage based leave record',
        description:
          '__Activity name :__ PostWageBasedLeaveByLeavePolicyId\n\nAdd a wage based leave \n',
        operationId: 'PostWageBasedLeaveByLeavePolicyId',
      },
    },
  )
  .get(
    '/providers/employers/leavePolicies/:leavePolicyId/yearsofservicebasedleave',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetYearsOfServiceBasedLeaveByLeavePolicyIdParams,
      query: ProvidersModel.GetYearsOfServiceBasedLeaveByLeavePolicyIdQuery,
      headers: ProvidersModel.GetYearsOfServiceBasedLeaveByLeavePolicyIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetYearsOfServiceBasedLeaveByLeavePolicyIdResponse400,
        401: ProvidersModel.GetYearsOfServiceBasedLeaveByLeavePolicyIdResponse401,
        403: ProvidersModel.GetYearsOfServiceBasedLeaveByLeavePolicyIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Leave policy'],
        summary: 'years of service based leave',
        description:
          '__Activity name :__ GetYearsOfServiceBasedLeaveByLeavePolicyId <br/>  <br/>  Returns the years of service based leave for the given leave policy.\n',
        operationId: 'GetYearsOfServiceBasedLeaveByLeavePolicyId',
      },
    },
  )
  .post(
    '/providers/employers/leavePolicies/:leavePolicyId/yearsofservicebasedleave',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostYearsOfServiceBasedLeaveByLeavePolicyIdParams,
      headers: ProvidersModel.PostYearsOfServiceBasedLeaveByLeavePolicyIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostYearsOfServiceBasedLeaveByLeavePolicyIdResponse400,
        401: ProvidersModel.PostYearsOfServiceBasedLeaveByLeavePolicyIdResponse401,
        403: ProvidersModel.PostYearsOfServiceBasedLeaveByLeavePolicyIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Leave policy'],
        summary: 'Create a years of service based leave record',
        description:
          '__Activity name :__ PostYearsOfServiceBasedLeaveByLeavePolicyId\n\nAdd a years of service based leave \n',
        operationId: 'PostYearsOfServiceBasedLeaveByLeavePolicyId',
      },
    },
  )
  .get(
    '/providers/employers/leavepolicies/:leavePolicyId/employments',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetEmploymentsByLeavePolicyIdParams,
      query: ProvidersModel.GetEmploymentsByLeavePolicyIdQuery,
      headers: ProvidersModel.GetEmploymentsByLeavePolicyIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetEmploymentsByLeavePolicyIdResponse400,
        401: ProvidersModel.GetEmploymentsByLeavePolicyIdResponse401,
        403: ProvidersModel.GetEmploymentsByLeavePolicyIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Leave policy and employment links'],
        summary: 'Get list of linked employments for the leave policy',
        description:
          '__Activity name:__ GetEmploymentsByLeavePolicyId\nGet the list of employments that are linked for this leave policy.\nWhen a leave policy and an employment are linked, that means the employment will be provided with leave based on the policy.\n',
        operationId: 'GetEmploymentsByLeavePolicyId',
      },
    },
  )
  .patch(
    '/providers/employers/leavepolicies/:leavePolicyId/employments',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PatchEmploymentsByLeavePolicyIdParams,
      headers: ProvidersModel.PatchEmploymentsByLeavePolicyIdHeaders,
      body: ProvidersModel.PatchEmploymentsByLeavePolicyIdBody,
      response: {
        200: t.Void(),
        400: ProvidersModel.PatchEmploymentsByLeavePolicyIdResponse400,
        401: ProvidersModel.PatchEmploymentsByLeavePolicyIdResponse401,
        403: ProvidersModel.PatchEmploymentsByLeavePolicyIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PatchEmploymentsByLeavePolicyIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Leave policy and employment links'],
        summary: 'Create or delete multiple linked employments for the leave policy',
        description:
          "__Activity name:__ PatchEmploymentsByLeavePolicyId\nThis endpoint enables the user to create or delete multiple 'linkages' with one call. This is mostly useful updating a larger number of employments for the given leave policy.\n",
        operationId: 'PatchEmploymentsByLeavePolicyId',
      },
    },
  )
  .get('/providers/employers/minimized', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ProvidersModel.GetEmployersMinimizedByUserQuery,
    headers: ProvidersModel.GetEmployersMinimizedByUserHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetEmployersMinimizedByUserResponse400,
      401: ProvidersModel.GetEmployersMinimizedByUserResponse401,
      403: ProvidersModel.GetEmployersMinimizedByUserResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employer'],
      summary: 'List of employers with fewer fields for performance reasons',
      description:
        '__Activity name :__ GetEmployersMinimizedByUser\n\nGet a list of all employers accessible to the current user.  With this endpoint we introduced the "Minimized" resource which contains fewer fields then `/providers/employers`. This version should increase performance when requesting employments for large employers.\n',
      operationId: 'GetEmployersMinimizedByUser',
    },
  })
  .get('/providers/employers/notes/:noteId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetEmployerNoteByNoteIdParams,
    query: ProvidersModel.GetEmployerNoteByNoteIdQuery,
    headers: ProvidersModel.GetEmployerNoteByNoteIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetEmployerNoteByNoteIdResponse400,
      401: ProvidersModel.GetEmployerNoteByNoteIdResponse401,
      403: ProvidersModel.GetEmployerNoteByNoteIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employer notes'],
      summary: 'Details of an employer note',
      description: '__Activity name :__ GetEmployerNoteByNoteId\n\nGet the details of a note\n',
      operationId: 'GetEmployerNoteByNoteId',
    },
  })
  .put('/providers/employers/notes/:noteId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PutEmployerNoteByNoteIdParams,
    headers: ProvidersModel.PutEmployerNoteByNoteIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.PutEmployerNoteByNoteIdResponse400,
      401: ProvidersModel.PutEmployerNoteByNoteIdResponse401,
      403: ProvidersModel.PutEmployerNoteByNoteIdResponse403,
      404: t.Void(),
      409: ProvidersModel.PutEmployerNoteByNoteIdResponse409,
      500: t.Void(),
    },
    detail: {
      tags: ['Employer notes'],
      summary: 'Edit an employer note record',
      description:
        "__Activity name :__ PutEmployerNoteByNoteId\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding ` / metadata ` to the PUT URL.\n",
      operationId: 'PutEmployerNoteByNoteId',
    },
  })
  .delete('/providers/employers/notes/:noteId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.DeleteEmployerNoteByNoteIdParams,
    headers: ProvidersModel.DeleteEmployerNoteByNoteIdHeaders,
    response: {
      200: ProvidersModel.DeleteEmployerNoteByNoteIdResponse200,
      400: ProvidersModel.DeleteEmployerNoteByNoteIdResponse400,
      401: ProvidersModel.DeleteEmployerNoteByNoteIdResponse401,
      403: ProvidersModel.DeleteEmployerNoteByNoteIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employer notes'],
      summary: 'Delete an employer note record',
      description:
        '__Activity name :__ DeleteEmployerNoteByNoteId\n\nDelete an existing note record\n',
      operationId: 'DeleteEmployerNoteByNoteId',
    },
  })
  .patch('/providers/employers/notifications', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ProvidersModel.PatchNotificationsHeaders,
    body: ProvidersModel.PatchNotificationsBody,
    response: {
      200: t.Void(),
      400: ProvidersModel.PatchNotificationsResponse400,
      401: ProvidersModel.PatchNotificationsResponse401,
      403: ProvidersModel.PatchNotificationsResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Notification'],
      summary: 'Mark one or more notifications as read.',
      description:
        '__Activity name :__ PatchNotificationsByEmployerId\n\nMark notifications as read\n',
      operationId: 'PatchNotifications',
    },
  })
  .patch(
    '/providers/employers/payrollAdministrations/:payrollAdministrationId/mdvNotifications',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PatchMdvNotificationsByPayrollAdministrationIdParams,
      headers: ProvidersModel.PatchMdvNotificationsByPayrollAdministrationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PatchMdvNotificationsByPayrollAdministrationIdResponse400,
        401: ProvidersModel.PatchMdvNotificationsByPayrollAdministrationIdResponse401,
        403: ProvidersModel.PatchMdvNotificationsByPayrollAdministrationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Mdv notifications'],
        summary: 'MDV notifications',
        description:
          '__Activity name :__ PatchMdvNotificationsByPayrollAdministrationId\n\nMdv notifications\n',
        operationId: 'PatchMdvNotificationsByPayrollAdministrationId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/apgpensiondeclarations/:apgPensionDeclarationId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetApgPensionDeclarationByApgPensionDeclarationIdParams,
      query: ProvidersModel.GetApgPensionDeclarationByApgPensionDeclarationIdQuery,
      headers: ProvidersModel.GetApgPensionDeclarationByApgPensionDeclarationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetApgPensionDeclarationByApgPensionDeclarationIdResponse400,
        401: ProvidersModel.GetApgPensionDeclarationByApgPensionDeclarationIdResponse401,
        403: ProvidersModel.GetApgPensionDeclarationByApgPensionDeclarationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Apg pension declaration'],
        summary: 'Detail APG pension declaration for an administration',
        description:
          '__Activity name :__ GetApgPensionDeclarationByApgPensionDeclarationId\n\n\nDetails of APG pension declaration\n',
        operationId: 'GetApgPensionDeclarationByApgPensionDeclarationId',
      },
    },
  )
  .patch(
    '/providers/employers/payrolladministrations/apgpensiondeclarations/:apgPensionDeclarationId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PatchApgPensionDeclarationByApgPensionDeclarationIdParams,
      headers: ProvidersModel.PatchApgPensionDeclarationByApgPensionDeclarationIdHeaders,
      body: ProvidersModel.PatchApgPensionDeclarationByApgPensionDeclarationIdBody,
      response: {
        200: t.Void(),
        400: ProvidersModel.PatchApgPensionDeclarationByApgPensionDeclarationIdResponse400,
        401: ProvidersModel.PatchApgPensionDeclarationByApgPensionDeclarationIdResponse401,
        403: ProvidersModel.PatchApgPensionDeclarationByApgPensionDeclarationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Apg pension declaration'],
        summary: 'Change the status of a apg pension declaration',
        description:
          '__Activity name :__ PatchApgPensionDeclarationByApgPensionDeclarationId\n\n\nThis endpoints changes the status of the Apg pensiondeclaration based on the provided action.\n',
        operationId: 'PatchApgPensionDeclarationByApgPensionDeclarationId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/apgpensiondeclarations/:apgPensionDeclarationId/message',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetMessageByApgPensionDeclarationIdParams,
      headers: ProvidersModel.GetMessageByApgPensionDeclarationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetMessageByApgPensionDeclarationIdResponse400,
        401: ProvidersModel.GetMessageByApgPensionDeclarationIdResponse401,
        403: ProvidersModel.GetMessageByApgPensionDeclarationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Apg pension declaration'],
        summary: 'Download the message of a of an APG pension declaration',
        description:
          '__Activity name :__ GetMessageByApgPensionDeclarationId  \n\n\nDownload the message of the APG pension declaration (pensioenaangiftebericht) in xml. Please note that this does NOT refer to the response message, but to the initial message i.e. pensioenaangiftebericht.\n',
        operationId: 'GetMessageByApgPensionDeclarationId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/apgpensiondeclarations/:apgPensionDeclarationId/overview',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetOverviewByApgPensionDeclarationIdParams,
      headers: ProvidersModel.GetOverviewByApgPensionDeclarationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetOverviewByApgPensionDeclarationIdResponse400,
        401: ProvidersModel.GetOverviewByApgPensionDeclarationIdResponse401,
        403: ProvidersModel.GetOverviewByApgPensionDeclarationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Apg pension declaration'],
        summary: 'Download the overview report of an APG pension declaration',
        description:
          '__Activity name :__ GetOverviewByApgPensionDeclarationId\n\n\nDownload the APG pension declaration overiew\n',
        operationId: 'GetOverviewByApgPensionDeclarationId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/journalruns/:journalrunId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetJournalRunByJournalRunIdParams,
      headers: ProvidersModel.GetJournalRunByJournalRunIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetJournalRunByJournalRunIdResponse400,
        401: ProvidersModel.GetJournalRunByJournalRunIdResponse401,
        403: ProvidersModel.GetJournalRunByJournalRunIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Journal run'],
        summary: 'Details of a journal run',
        description:
          '__Activity name :__ GetJournalRunByJournalRunId\n\nReturns the details of a journal run. </br>\n',
        operationId: 'GetJournalRunByJournalRunId',
      },
    },
  )
  .patch(
    '/providers/employers/payrolladministrations/journalruns/:journalrunId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PatchJournalRunByJournalRunIdParams,
      headers: ProvidersModel.PatchJournalRunByJournalRunIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PatchJournalRunByJournalRunIdResponse400,
        401: ProvidersModel.PatchJournalRunByJournalRunIdResponse401,
        403: ProvidersModel.PatchJournalRunByJournalRunIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PatchJournalRunByJournalRunIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Journal run'],
        summary: 'Change the status of a journal run',
        description:
          "__Activity name :__ PatchJournalRunByJournalRunId\n\nUpdate the status of a journal run\n* Action 'markAsSuccessfullyExported'; will change the status of the journal run to 'exported'. Please note this action will not perform an actual export, but simply allows the user the manage status to match their actualities.</br>\n* Action 'MarkAsProcessingFailed'; will change the status of the journal run to 'export failed'. Please note this action will not perform an actual export, but simply allows the user the manage status to match their actualities.\n",
        operationId: 'PatchJournalRunByJournalRunId',
      },
    },
  )
  .post(
    '/providers/employers/payrolladministrations/journalruns/:journalrunId/download',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostDownloadJournalRunExportByJournalRunIdParams,
      headers: ProvidersModel.PostDownloadJournalRunExportByJournalRunIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PostDownloadJournalRunExportByJournalRunIdResponse400,
        401: ProvidersModel.PostDownloadJournalRunExportByJournalRunIdResponse401,
        403: ProvidersModel.PostDownloadJournalRunExportByJournalRunIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PostDownloadJournalRunExportByJournalRunIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Journal run'],
        summary: 'Download the journal run',
        description:
          '__Activity name :__ PostDownloadJournalRunExportByJournalRunId\n\nDownload a journal run to a journal application. Use the defaults and metadata to acquire the journal application settings.\n',
        operationId: 'PostDownloadJournalRunExportByJournalRunId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/journalruns/:journalrunId/errors',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetJournalRunErrorsByJournalRunIdParams,
      headers: ProvidersModel.GetJournalRunErrorsByJournalRunIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetJournalRunErrorsByJournalRunIdResponse400,
        401: ProvidersModel.GetJournalRunErrorsByJournalRunIdResponse401,
        403: ProvidersModel.GetJournalRunErrorsByJournalRunIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Journal run'],
        summary: 'Errors of a journal run',
        description:
          '__Activity name :__ GetJournalRunErrorsByJournalRunId\n\nErrors that occured while processing the journalrun can be obtained via this endpoint.\n',
        operationId: 'GetJournalRunErrorsByJournalRunId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/journalruns/:journalrunId/exportAuditTrail',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetJournalRunExportAuditTrailByJournalRunIdParams,
      query: ProvidersModel.GetJournalRunExportAuditTrailByJournalRunIdQuery,
      headers: ProvidersModel.GetJournalRunExportAuditTrailByJournalRunIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetJournalRunExportAuditTrailByJournalRunIdResponse400,
        401: ProvidersModel.GetJournalRunExportAuditTrailByJournalRunIdResponse401,
        403: ProvidersModel.GetJournalRunExportAuditTrailByJournalRunIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Journal run'],
        summary: 'List export attempts for a journal run',
        description:
          '__Activity name :__ GetJournalRunExportAuditTrailByJournalRunId\n\nReturns the export audit trail for a journal run\n',
        operationId: 'GetJournalRunExportAuditTrailByJournalRunId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/journalruns/:journalrunId/results',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetJournalRunResultsByJournalRunIdParams,
      headers: ProvidersModel.GetJournalRunResultsByJournalRunIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetJournalRunResultsByJournalRunIdResponse400,
        401: ProvidersModel.GetJournalRunResultsByJournalRunIdResponse401,
        403: ProvidersModel.GetJournalRunResultsByJournalRunIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Journal run results'],
        summary: 'Get journal results for a journal run',
        description:
          '__Activity name :__ GetJournalRunResultsByJournalRunId\n\nReturns the journal run results for the journal run. Journal runs with journalRunStatus = 0,1,2,3 dont have results and this endpoint will return an error if called for a journal run with that status.\n',
        operationId: 'GetJournalRunResultsByJournalRunId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/journalruns/:journalrunId/runoverview',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetRunOverviewByJournalRunIdParams,
      query: ProvidersModel.GetRunOverviewByJournalRunIdQuery,
      headers: ProvidersModel.GetRunOverviewByJournalRunIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetRunOverviewByJournalRunIdResponse400,
        401: ProvidersModel.GetRunOverviewByJournalRunIdResponse401,
        403: ProvidersModel.GetRunOverviewByJournalRunIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Journal run overview'],
        summary: 'Get journal run overview for a journal run',
        description:
          '__Activity name :__ GetRunOverviewByJournalRunId\n\nReturns the journal run overview in csv for the journal run. Journal runs with journalRunStatus = 0,1,2,3 dont have results and this endpoint will return an error if called for a journal run with that status.\n',
        operationId: 'GetRunOverviewByJournalRunId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/journalruns/:journalrunId/runoverviewperemployment',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetRunOverviewPerEmploymentByJournalRunIdParams,
      query: ProvidersModel.GetRunOverviewPerEmploymentByJournalRunIdQuery,
      headers: ProvidersModel.GetRunOverviewPerEmploymentByJournalRunIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetRunOverviewPerEmploymentByJournalRunIdResponse400,
        401: ProvidersModel.GetRunOverviewPerEmploymentByJournalRunIdResponse401,
        403: ProvidersModel.GetRunOverviewPerEmploymentByJournalRunIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Journal run overview'],
        summary: 'Get journal run overview per employment for a journal run',
        description:
          '__Activity name :__ GetRunOverviewPerEmploymentByJournalRunId\n\nReturns the journal run overview in csv for the journal run. Journal runs with journalRunStatus = 0,1,2,3 dont have results and this endpoint will return an error if called for a journal run with that status.\n',
        operationId: 'GetRunOverviewPerEmploymentByJournalRunId',
      },
    },
  )
  .post(
    '/providers/employers/payrolladministrations/journalruns/:journalrunId/send',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostSendJournalRunExportByJournalRunIdParams,
      headers: ProvidersModel.PostSendJournalRunExportByJournalRunIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PostSendJournalRunExportByJournalRunIdResponse400,
        401: ProvidersModel.PostSendJournalRunExportByJournalRunIdResponse401,
        403: ProvidersModel.PostSendJournalRunExportByJournalRunIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PostSendJournalRunExportByJournalRunIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Journal run'],
        summary: 'Send the journal run',
        description:
          '__Activity name :__ PostSendJournalRunExportByJournalRunId\n\nSend a journal run to a journal application. Use the defaults and metadata to acquire the journal application settings. The defaults endpoint contains values for all required fields. \n\nThere are two metadata endpoints: \n\n- /journalruns/{journalrunId}/send/metadata\n\n- /journalruns/{journalrunId}/send/metadata/accountId/{accountId}\n',
        operationId: 'PostSendJournalRunExportByJournalRunId',
      },
    },
  )
  .patch('/providers/employers/payrolladministrations/payrollruns', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ProvidersModel.PatchPayrollrunsByPayrollRunIdsHeaders,
    body: ProvidersModel.PatchPayrollrunsByPayrollRunIdsBody,
    response: {
      200: t.Void(),
      400: ProvidersModel.PatchPayrollrunsByPayrollRunIdsResponse400,
      401: ProvidersModel.PatchPayrollrunsByPayrollRunIdsResponse401,
      403: ProvidersModel.PatchPayrollrunsByPayrollRunIdsResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Review payroll run'],
      summary: 'Change the status of payrollruns',
      description:
        '__Activity name :__ PatchPayrollrunsByPayrollRunIds\n\nThis action may only be performed succesfully of the following requirements are met;\n* The payroll run is ready for approval (status 1)\n\nUpdate the status of one or more payrollruns\n',
      operationId: 'PatchPayrollrunsByPayrollRunIds',
    },
  })
  .get(
    '/providers/employers/payrolladministrations/payrollruns/notes/:noteId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetPayrollRunNoteByNoteIdParams,
      query: ProvidersModel.GetPayrollRunNoteByNoteIdQuery,
      headers: ProvidersModel.GetPayrollRunNoteByNoteIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetPayrollRunNoteByNoteIdResponse400,
        401: ProvidersModel.GetPayrollRunNoteByNoteIdResponse401,
        403: ProvidersModel.GetPayrollRunNoteByNoteIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll run notes'],
        summary: 'Details of a payroll run note',
        description: '__Activity name :__ GetPayrollRunNoteByNoteId\n\nGet the details of a note\n',
        operationId: 'GetPayrollRunNoteByNoteId',
      },
    },
  )
  .put(
    '/providers/employers/payrolladministrations/payrollruns/notes/:noteId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutPayrollRunNoteByNoteIdParams,
      headers: ProvidersModel.PutPayrollRunNoteByNoteIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutPayrollRunNoteByNoteIdResponse400,
        401: ProvidersModel.PutPayrollRunNoteByNoteIdResponse401,
        403: ProvidersModel.PutPayrollRunNoteByNoteIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutPayrollRunNoteByNoteIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll run notes'],
        summary: 'Edit a payroll run note record',
        description:
          "__Activity name :__ PutPayrollRunNoteByNoteId\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding ` / metadata ` to the PUT URL.\n",
        operationId: 'PutPayrollRunNoteByNoteId',
      },
    },
  )
  .delete(
    '/providers/employers/payrolladministrations/payrollruns/notes/:noteId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeletePayrollRunNoteByNoteIdParams,
      headers: ProvidersModel.DeletePayrollRunNoteByNoteIdHeaders,
      response: {
        200: ProvidersModel.DeletePayrollRunNoteByNoteIdResponse200,
        400: ProvidersModel.DeletePayrollRunNoteByNoteIdResponse400,
        401: ProvidersModel.DeletePayrollRunNoteByNoteIdResponse401,
        403: ProvidersModel.DeletePayrollRunNoteByNoteIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll run notes'],
        summary: 'Delete a payroll run note record',
        description:
          '__Activity name :__ DeletePayrollRunNoteByNoteId\n\nDelete an existing note record\n',
        operationId: 'DeletePayrollRunNoteByNoteId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/sepafiles/:sepafileId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetSepaFileBySepaFileIdParams,
      query: ProvidersModel.GetSepaFileBySepaFileIdQuery,
      headers: ProvidersModel.GetSepaFileBySepaFileIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetSepaFileBySepaFileIdResponse400,
        401: ProvidersModel.GetSepaFileBySepaFileIdResponse401,
        403: ProvidersModel.GetSepaFileBySepaFileIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll run downloads'],
        summary: 'Download a SEPA file',
        description:
          '__Activity name :__ GetSepaFileBySepaFileId\n\nReturns the specified SEPA payments file as a XML file.',
        operationId: 'GetSepaFileBySepaFileId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetPayrollRunByPayrollRunIdParams,
      headers: ProvidersModel.GetPayrollRunByPayrollRunIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetPayrollRunByPayrollRunIdResponse400,
        401: ProvidersModel.GetPayrollRunByPayrollRunIdResponse401,
        403: ProvidersModel.GetPayrollRunByPayrollRunIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll run'],
        summary: 'Details of a payrollrun',
        description:
          '__Activity name :__ GetPayrollRunByPayrollRunId\n\nGet the details of a single payrollrun\n',
        operationId: 'GetPayrollRunByPayrollRunId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/BalanceSheet',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetPayrollRunBalanceSheetByPayrollRunIdParams,
      headers: ProvidersModel.GetPayrollRunBalanceSheetByPayrollRunIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetPayrollRunBalanceSheetByPayrollRunIdResponse400,
        401: ProvidersModel.GetPayrollRunBalanceSheetByPayrollRunIdResponse401,
        403: ProvidersModel.GetPayrollRunBalanceSheetByPayrollRunIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll run downloads'],
        summary: 'Get payroll run balance sheet',
        description:
          '__Activity name :__ GetPayrollRunBalanceSheetByPayrollRunId\n\nThis endpoint returns per payroll components, marked as relevant for the general ledge (balance sheet), the sum of the values.\n\nIf for the given payroll period of the payroll run a "journal profile" is configured the endpoint also returns the ledger account and costcenter/costunit linked to the given payroll component in the "journal profile"\n',
        operationId: 'GetPayrollRunBalanceSheetByPayrollRunId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/defaultset',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetDefaultSetByPayrollRunIdParams,
      headers: ProvidersModel.GetDefaultSetByPayrollRunIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetDefaultSetByPayrollRunIdResponse400,
        401: ProvidersModel.GetDefaultSetByPayrollRunIdResponse401,
        403: ProvidersModel.GetDefaultSetByPayrollRunIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll run downloads'],
        summary: 'Download the default set of downloads for a payroll run',
        description:
          'Returns the default set of downloads for the payroll run as a PDF file. The default set of downloads can be defined by the user.\n',
        operationId: 'GetDefaultSetByPayrollRunId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/errorsandwarnings',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetErrorsAndWarningsByPayrollRunIdParams,
      headers: ProvidersModel.GetErrorsAndWarningsByPayrollRunIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetErrorsAndWarningsByPayrollRunIdResponse400,
        401: ProvidersModel.GetErrorsAndWarningsByPayrollRunIdResponse401,
        403: ProvidersModel.GetErrorsAndWarningsByPayrollRunIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll run downloads'],
        summary: 'Download errors and warnings for a payroll run',
        description:
          '__Activity name :__ GetErrorsAndWarningsByPayrollRunId\n\nReturns an overview of errors and warnings that occurred during the payroll run as a PDF file.\n',
        operationId: 'GetErrorsAndWarningsByPayrollRunId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/journalentriesperdistributionunitoverviews',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetJournalEntriesPerDistributionUnitOverviewsByPayrollRunIdParams,
      headers: ProvidersModel.GetJournalEntriesPerDistributionUnitOverviewsByPayrollRunIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetJournalEntriesPerDistributionUnitOverviewsByPayrollRunIdResponse400,
        401: ProvidersModel.GetJournalEntriesPerDistributionUnitOverviewsByPayrollRunIdResponse401,
        403: ProvidersModel.GetJournalEntriesPerDistributionUnitOverviewsByPayrollRunIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll run downloads'],
        summary: 'Download the journal entries by distribution Unit.',
        description:
          '__Activity name :__ GetJournalEntriesPerDistributionUnitOverviewsByPayrollRunId\n\nReturns the journal entries by distribution Unit for a payroll run as a PDF file.\n',
        operationId: 'GetJournalEntriesPerDistributionUnitOverviewsByPayrollRunId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/notes',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetPayrollRunNotesByPayrollRunIdParams,
      query: ProvidersModel.GetPayrollRunNotesByPayrollRunIdQuery,
      headers: ProvidersModel.GetPayrollRunNotesByPayrollRunIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetPayrollRunNotesByPayrollRunIdResponse400,
        401: ProvidersModel.GetPayrollRunNotesByPayrollRunIdResponse401,
        403: ProvidersModel.GetPayrollRunNotesByPayrollRunIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll run notes'],
        summary: 'Get a list of notes for a payroll run.',
        description:
          '__Activity name :__ GetPayrollRunNotesByPayrollRunId\n\nGet a list of notes, available for the user, for the payroll run. \n',
        operationId: 'GetPayrollRunNotesByPayrollRunId',
      },
    },
  )
  .post(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/notes',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostPayrollRunNoteByPayrollRunIdParams,
      headers: ProvidersModel.PostPayrollRunNoteByPayrollRunIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostPayrollRunNoteByPayrollRunIdResponse400,
        401: ProvidersModel.PostPayrollRunNoteByPayrollRunIdResponse401,
        403: ProvidersModel.PostPayrollRunNoteByPayrollRunIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll run notes'],
        summary: 'Add a note for a payroll run',
        description:
          "__Activity name :__ PostPayrollRunNoteByPayrollRunId\n\n__Metadata:__ Possible options for fields of the type 'metadata' can be acquired(GET)by adding `/metadata` to the POST URL.\n\n__Defaults:__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
        operationId: 'PostPayrollRunNoteByPayrollRunId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/paymentoverviews',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetPaymentOverviewsByPayrollRunIdParams,
      headers: ProvidersModel.GetPaymentOverviewsByPayrollRunIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetPaymentOverviewsByPayrollRunIdResponse400,
        401: ProvidersModel.GetPaymentOverviewsByPayrollRunIdResponse401,
        403: ProvidersModel.GetPaymentOverviewsByPayrollRunIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll run downloads'],
        summary: 'Download payment overviews for a payroll run',
        description:
          '__Activity name :__ GetPaymentOverviewsByPayrollRunId\n\nReturns payment overviews for a payroll run as a PDF file. By default the payment overview 1 is returned.\n',
        operationId: 'GetPaymentOverviewsByPayrollRunId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/payrollcontrolregister',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetPayrollControlRegisterByPayrollRunIdParams,
      headers: ProvidersModel.GetPayrollControlRegisterByPayrollRunIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetPayrollControlRegisterByPayrollRunIdResponse400,
        401: ProvidersModel.GetPayrollControlRegisterByPayrollRunIdResponse401,
        403: ProvidersModel.GetPayrollControlRegisterByPayrollRunIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll run downloads'],
        summary: 'Download payroll control register for a payroll run',
        description:
          '__Activity name :__ GetPayrollControlRegisterByPayrollRunId\n\nReturns payroll control register for a payroll run as a PDF file.\n',
        operationId: 'GetPayrollControlRegisterByPayrollRunId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/payslips',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetPayslipsByPayrollRunIdParams,
      headers: ProvidersModel.GetPayslipsByPayrollRunIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetPayslipsByPayrollRunIdResponse400,
        401: ProvidersModel.GetPayslipsByPayrollRunIdResponse401,
        403: ProvidersModel.GetPayslipsByPayrollRunIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll run downloads'],
        summary: 'Download payslips for a payroll run',
        description:
          '__Activity name :__ GetPayslipsByPayrollRunId\n\n\nReturns the payslips for a payroll run as a PDF file. By default the payslips are sorted by `employeeNumber`.\n',
        operationId: 'GetPayslipsByPayrollRunId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/results',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetPayrollRunResultsByPayrollRunIdParams,
      headers: ProvidersModel.GetPayrollRunResultsByPayrollRunIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetPayrollRunResultsByPayrollRunIdResponse400,
        401: ProvidersModel.GetPayrollRunResultsByPayrollRunIdResponse401,
        403: ProvidersModel.GetPayrollRunResultsByPayrollRunIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll run results'],
        summary: 'Get results for a payroll run',
        description:
          '__Activity name :__ GetPayrollRunResultsByPayrollRunId  \n\nReturns the results for the payroll run\n',
        operationId: 'GetPayrollRunResultsByPayrollRunId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/runoverviews',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetRunOverviewsByPayrollRunIdParams,
      headers: ProvidersModel.GetRunOverviewsByPayrollRunIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetRunOverviewsByPayrollRunIdResponse400,
        401: ProvidersModel.GetRunOverviewsByPayrollRunIdResponse401,
        403: ProvidersModel.GetRunOverviewsByPayrollRunIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll run downloads'],
        summary: 'Download run overviews for a payroll run',
        description:
          '__Activity name :__ GetRunOverviewsByPayrollRunId\n\nReturns run overviews for a payroll run as a PDF file.\n',
        operationId: 'GetRunOverviewsByPayrollRunId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/sepafiles',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetSepaFilesByPayrollRunIdParams,
      headers: ProvidersModel.GetSepaFilesByPayrollRunIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetSepaFilesByPayrollRunIdResponse400,
        401: ProvidersModel.GetSepaFilesByPayrollRunIdResponse401,
        403: ProvidersModel.GetSepaFilesByPayrollRunIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll run downloads'],
        summary: 'Get a list of SEPA files for a payroll run',
        description:
          '__Activity name :__ GetSepaFilesByPayrollRunId\n\nReturns the SEPA file(s) for the specified payroll run.',
        operationId: 'GetSepaFilesByPayrollRunId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/totalsepafile',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetTotalSepaFileByPayrollRunIdParams,
      query: ProvidersModel.GetTotalSepaFileByPayrollRunIdQuery,
      headers: ProvidersModel.GetTotalSepaFileByPayrollRunIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetTotalSepaFileByPayrollRunIdResponse400,
        401: ProvidersModel.GetTotalSepaFileByPayrollRunIdResponse401,
        403: ProvidersModel.GetTotalSepaFileByPayrollRunIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll run downloads'],
        summary: 'Download a total SEPA file',
        description:
          '__Activity name :__ GetTotalSepaFileByPayrollRunId\n\nReturns the total SEPA payments file as a XML file. This file contains the payments of all the available SEPA payment files available for the specified payroll run.',
        operationId: 'GetTotalSepaFileByPayrollRunId',
      },
    },
  )
  .post(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/undo',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.UndoPayrollRunByPayrollRunIdParams,
      headers: ProvidersModel.UndoPayrollRunByPayrollRunIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.UndoPayrollRunByPayrollRunIdResponse400,
        401: ProvidersModel.UndoPayrollRunByPayrollRunIdResponse401,
        403: ProvidersModel.UndoPayrollRunByPayrollRunIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Undo payroll run'],
        summary: 'Undo payroll run (verwijderen loonrun)',
        description:
          "__Activity name :__ UndoPayrollRunByPayrollRunId This is a controller endpoint to perform an action.\n\nIn the older Loket GUI this specific action is referred to as 'Verwijderen loonrun' If this action is performed succesfully then the payroll run will be 'deleted' in the sense that its results will be undone. Please note that situations where an approved payroll run would have to be 'undone' should be generally be avoided. Preferably any mistakes or consistencies should be picked out at an earlier stage in the payroll process.\n\nThis action may only be performed succesfully of the following requirements are met;\n\n* The payroll run is the very last payroll run that has been approved within this payroll administration\n* It is not possible to undo a  payroll run if there is currently a payroll run with status 0  (to be processed) or 1 (awaiting approval) within the payroll administation.\n* Additionally, no related (external) information should still be present for the given payroll run. This will be validated by the endpoint.\n\n__Metadata :__  No metadata endpoint available for this controller endpoint.\n\n__Defaults :__ No defaults endpoint available for this controller endpoint.",
        operationId: 'UndoPayrollRunByPayrollRunId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/payrollruns/:payrollrunId/wagesheets',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetWageSheetsByPayrollRunIdParams,
      headers: ProvidersModel.GetWageSheetsByPayrollRunIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetWageSheetsByPayrollRunIdResponse400,
        401: ProvidersModel.GetWageSheetsByPayrollRunIdResponse401,
        403: ProvidersModel.GetWageSheetsByPayrollRunIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll run downloads'],
        summary: 'Download wage sheets for a payroll run',
        description:
          '__Activity name :__ GetWageSheetsByPayrollRunId\n\nReturns the wage sheets for a payroll run as a PDF file or XLSX file. By default the wage sheets contain information on both the employer and the employees.\n',
        operationId: 'GetWageSheetsByPayrollRunId',
      },
    },
  )
  .patch(
    '/providers/employers/payrolladministrations/payrolltaxreturns',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: ProvidersModel.PatchPayrollTaxReturnsByPayrollTaxReturnIdsHeaders,
      body: ProvidersModel.PatchPayrollTaxReturnsByPayrollTaxReturnIdsBody,
      response: {
        200: t.Void(),
        400: ProvidersModel.PatchPayrollTaxReturnsByPayrollTaxReturnIdsResponse400,
        401: ProvidersModel.PatchPayrollTaxReturnsByPayrollTaxReturnIdsResponse401,
        403: ProvidersModel.PatchPayrollTaxReturnsByPayrollTaxReturnIdsResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll tax return'],
        summary: 'Change the status of payroll tax returns',
        description:
          '__Activity name :__ PatchPayrollTaxReturnsByPayrollTaxReturnIds\n\nThis endpoints changes the status of the list of the payroll tax returns provided in the request body based on the provided action.\n',
        operationId: 'PatchPayrollTaxReturnsByPayrollTaxReturnIds',
      },
    },
  )
  .patch(
    '/providers/employers/payrolladministrations/payrolltaxreturns/:payrolltaxreturnId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PatchPayrollTaxReturnByMessageReferenceParams,
      headers: ProvidersModel.PatchPayrollTaxReturnByMessageReferenceHeaders,
      body: ProvidersModel.PatchPayrollTaxReturnByMessageReferenceBody,
      response: {
        200: t.Void(),
        400: ProvidersModel.PatchPayrollTaxReturnByMessageReferenceResponse400,
        401: ProvidersModel.PatchPayrollTaxReturnByMessageReferenceResponse401,
        403: ProvidersModel.PatchPayrollTaxReturnByMessageReferenceResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll tax return by message reference'],
        summary: 'Change the status of payroll tax returns',
        description:
          '__Activity name :__ PatchPayrollTaxReturnByMessageReference\n\nThis endpoints changes the status of the payroll tax returns provided in the path parameters based on the provided action.\n\nFunctionally, this endpoint is very similar to PatchPayrollTaxReturnsByPayrollTaxReturnIds endpoint,  however this endpoint takes the messageReference (NL: BERICHTKENMERK) as path id. Instead of payrollTaxReturnId (GUID). AND, in contrast, this endpoint is a SINGLE PATCH endpoint which consumes a path id.  \n',
        operationId: 'PatchPayrollTaxReturnByMessageReference',
      },
    },
  )
  .post(
    '/providers/employers/payrolladministrations/payrolltaxreturns/:payrolltaxreturnId/sendresponsemessagebymessagereference',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostSendResponseMessageByMessageReferenceParams,
      headers: ProvidersModel.PostSendResponseMessageByMessageReferenceHeaders,
      body: ProvidersModel.PostSendResponseMessageByMessageReferenceBody,
      response: {
        202: t.Void(),
        400: ProvidersModel.PostSendResponseMessageByMessageReferenceResponse400,
        401: ProvidersModel.PostSendResponseMessageByMessageReferenceResponse401,
        403: ProvidersModel.PostSendResponseMessageByMessageReferenceResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll tax return by message reference'],
        summary: 'Send the response message for the payroll tax return',
        description:
          '__Activity name :__ PostSendResponseMessageByMessageReference\n\nThis endpoint is identical to PostSendResponseMessageByPayrollTaxReturnId endpoint,  however this endpoint takes the messageReference (NL: BERICHTKENMERK) as path id. Instead of payrollTaxReturnId (GUID).  \n',
        operationId: 'PostSendResponseMessageByMessageReference',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/payrolltaxreturns/:payrolltaxreturnId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetPayrollTaxReturnByPayrollTaxReturnIdParams,
      headers: ProvidersModel.GetPayrollTaxReturnByPayrollTaxReturnIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetPayrollTaxReturnByPayrollTaxReturnIdResponse400,
        401: ProvidersModel.GetPayrollTaxReturnByPayrollTaxReturnIdResponse401,
        403: ProvidersModel.GetPayrollTaxReturnByPayrollTaxReturnIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll tax return'],
        summary: 'Details of a tax return for an administration',
        description:
          '__Activity name :__ GetPayrollTaxReturnByPayrollTaxReturnId\n\nThe details of a tax return for an administration\n',
        operationId: 'GetPayrollTaxReturnByPayrollTaxReturnId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/payrolltaxreturns/:payrolltaxreturnId/ideal',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetIdealUrlByPayrollTaxReturnIdParams,
      headers: ProvidersModel.GetIdealUrlByPayrollTaxReturnIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetIdealUrlByPayrollTaxReturnIdResponse400,
        401: ProvidersModel.GetIdealUrlByPayrollTaxReturnIdResponse401,
        403: ProvidersModel.GetIdealUrlByPayrollTaxReturnIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll tax return'],
        summary: 'Pay payroll taxes using IDEAL',
        description:
          '__Activity name :__ GetIdealUrlByPayrollTaxReturnId\n\nGet URL which allows the user to pay payroll taxes via IDEAL\n',
        operationId: 'GetIdealUrlByPayrollTaxReturnId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/payrolltaxreturns/:payrolltaxreturnId/idealPaymentStatus',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetIdealPaymentStatusByPayrollTaxReturnIdParams,
      headers: ProvidersModel.GetIdealPaymentStatusByPayrollTaxReturnIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetIdealPaymentStatusByPayrollTaxReturnIdResponse400,
        401: ProvidersModel.GetIdealPaymentStatusByPayrollTaxReturnIdResponse401,
        403: ProvidersModel.GetIdealPaymentStatusByPayrollTaxReturnIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll tax return'],
        summary: 'Get the status of the IDEAL payment',
        description:
          '__Activity name :__ GetIdealPaymentStatusByPayrollTaxReturnId\n\nGet the status of the IDEAL payment\n',
        operationId: 'GetIdealPaymentStatusByPayrollTaxReturnId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/payrolltaxreturns/:payrolltaxreturnId/message',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetMessageByPayrollTaxReturnIdParams,
      headers: ProvidersModel.GetMessageByPayrollTaxReturnIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetMessageByPayrollTaxReturnIdResponse400,
        401: ProvidersModel.GetMessageByPayrollTaxReturnIdResponse401,
        403: ProvidersModel.GetMessageByPayrollTaxReturnIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll tax return downloads'],
        summary: 'Download the message of a payroll tax return',
        description:
          '__Activity name :__ GetMessageByPayrollTaxReturnId   \n\nDownload the message of the payroll tax return (loonaangiftebericht) in xml. Please note that this does NOT refer to the response message, but to the initial message i.e. loonaangiftebericht.\n',
        operationId: 'GetMessageByPayrollTaxReturnId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/payrolltaxreturns/:payrolltaxreturnId/overview',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetOverviewByPayrollTaxReturnIdParams,
      headers: ProvidersModel.GetOverviewByPayrollTaxReturnIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetOverviewByPayrollTaxReturnIdResponse400,
        401: ProvidersModel.GetOverviewByPayrollTaxReturnIdResponse401,
        403: ProvidersModel.GetOverviewByPayrollTaxReturnIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll tax return downloads'],
        summary: 'Download the overview report of a payroll tax return',
        description:
          '__Activity name :__ GetOverviewByPayrollTaxReturnId\n\nDownload the payroll tax return overiew\n',
        operationId: 'GetOverviewByPayrollTaxReturnId',
      },
    },
  )
  .post(
    '/providers/employers/payrolladministrations/payrolltaxreturns/:payrolltaxreturnId/sendresponsemessage',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostSendResponseMessageByPayrollTaxReturnIdParams,
      headers: ProvidersModel.PostSendResponseMessageByPayrollTaxReturnIdHeaders,
      body: ProvidersModel.PostSendResponseMessageByPayrollTaxReturnIdBody,
      response: {
        202: t.Void(),
        400: ProvidersModel.PostSendResponseMessageByPayrollTaxReturnIdResponse400,
        401: ProvidersModel.PostSendResponseMessageByPayrollTaxReturnIdResponse401,
        403: ProvidersModel.PostSendResponseMessageByPayrollTaxReturnIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll tax return response message'],
        summary: 'Send the response message for the payroll tax return',
        description:
          '__Activity name :__ PostSendResponseMessageByPayrollTaxReturnId\n\nSend the response message of the payroll tax return (loonaangifte) that was received from the Belastingdienst,  to Loket.nl . \nThis is ONLY applicable for the limited group of parties that send and receive the payroll tax return themselves to the Belastingdienst. For the purposes of having those results visible in Loket the corresponding response message can be send to Loket via this endpoint.\n\nWhat this endpoint does is the following:\n* It will receive the xml response message. For the schema (XSD) of this xml response message we refer to the documentation by the Belastingdienst itself\n* A set of input validations will be performed.\n* If those steps are succesful the xml response message will placed in a designated directory. Where it will be picked up for final processing by a proces that runs about every 15 minutes\n* In other words; the result of this action will NOT be immediately visible\n',
        operationId: 'PostSendResponseMessageByPayrollTaxReturnId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/upapensiondeclarations/:upaPensionDeclarationId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetUpaPensionDeclarationByUpaPensionDeclarationIdParams,
      query: ProvidersModel.GetUpaPensionDeclarationByUpaPensionDeclarationIdQuery,
      headers: ProvidersModel.GetUpaPensionDeclarationByUpaPensionDeclarationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetUpaPensionDeclarationByUpaPensionDeclarationIdResponse400,
        401: ProvidersModel.GetUpaPensionDeclarationByUpaPensionDeclarationIdResponse401,
        403: ProvidersModel.GetUpaPensionDeclarationByUpaPensionDeclarationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Upa pension declaration'],
        summary: 'Detail UPA pension declaration',
        description:
          '__Activity name :__ GetUpaPensionDeclarationByUpaPensionDeclarationId\n\nDetails of UPA pension declaration\n',
        operationId: 'GetUpaPensionDeclarationByUpaPensionDeclarationId',
      },
    },
  )
  .patch(
    '/providers/employers/payrolladministrations/upapensiondeclarations/:upaPensionDeclarationId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PatchUpaPensionDeclarationByUpaPensionDeclarationIdParams,
      headers: ProvidersModel.PatchUpaPensionDeclarationByUpaPensionDeclarationIdHeaders,
      body: ProvidersModel.PatchUpaPensionDeclarationByUpaPensionDeclarationIdBody,
      response: {
        200: t.Void(),
        400: ProvidersModel.PatchUpaPensionDeclarationByUpaPensionDeclarationIdResponse400,
        401: ProvidersModel.PatchUpaPensionDeclarationByUpaPensionDeclarationIdResponse401,
        403: ProvidersModel.PatchUpaPensionDeclarationByUpaPensionDeclarationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Upa pension declaration'],
        summary: 'Change the status of a upa pension declaration',
        description:
          '__Activity name :__ PatchUpaPensionDeclarationByUpaPensionDeclarationId\n\nThis endpoints changes the status of the Upa pensiondeclaration based on the provided action.\n',
        operationId: 'PatchUpaPensionDeclarationByUpaPensionDeclarationId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/upapensiondeclarations/:upaPensionDeclarationId/message',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetMessageByUpaPensionDeclarationIdParams,
      headers: ProvidersModel.GetMessageByUpaPensionDeclarationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetMessageByUpaPensionDeclarationIdResponse400,
        401: ProvidersModel.GetMessageByUpaPensionDeclarationIdResponse401,
        403: ProvidersModel.GetMessageByUpaPensionDeclarationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Upa pension declaration'],
        summary: 'Download the message of a of an UPA pension declaration',
        description:
          '__Activity name :__ GetMessageByUpaPensionDeclarationId  \n\nDownload the message of the UPA pension declaration (pensioenaangiftebericht) in xml. Please note that this does NOT refer to the response message, but to the initial message i.e. pensioenaangiftebericht.\n',
        operationId: 'GetMessageByUpaPensionDeclarationId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/accumulatedbasicjournalresultsreport',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetAccumulatedBasicJournalResultsReportByPayrollAdministrationIdParams,
      query: ProvidersModel.GetAccumulatedBasicJournalResultsReportByPayrollAdministrationIdQuery,
      headers:
        ProvidersModel.GetAccumulatedBasicJournalResultsReportByPayrollAdministrationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetAccumulatedBasicJournalResultsReportByPayrollAdministrationIdResponse400,
        401: ProvidersModel.GetAccumulatedBasicJournalResultsReportByPayrollAdministrationIdResponse401,
        403: ProvidersModel.GetAccumulatedBasicJournalResultsReportByPayrollAdministrationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll administration reports'],
        summary: 'Download accumulated basic journal results report',
        description:
          '__Activity name :__ GetAccumulatedBasicJournalResultsReportByPayrollAdministrationId\n\nAcquire accumulated basic journal results reports (cumulatief journaal niet-verdicht en verdicht) at the payroll administration level. Currently this endpoint supports following report types to be requested:\n_Please note: this endpoint may only be used to acquire a report in the pdf-type format_ \n',
        operationId: 'GetAccumulatedBasicJournalResultsReportByPayrollAdministrationId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/accumulationsandbalancesreport',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetAccumulationsAndBalancesReportByPayrollAdministrationIdParams,
      query: ProvidersModel.GetAccumulationsAndBalancesReportByPayrollAdministrationIdQuery,
      headers: ProvidersModel.GetAccumulationsAndBalancesReportByPayrollAdministrationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetAccumulationsAndBalancesReportByPayrollAdministrationIdResponse400,
        401: ProvidersModel.GetAccumulationsAndBalancesReportByPayrollAdministrationIdResponse401,
        403: ProvidersModel.GetAccumulationsAndBalancesReportByPayrollAdministrationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll administration reports'],
        summary: 'Download accumulations and balances reports',
        description:
          '__Activity name :__ GetAccumulationsAndBalancesReportByPayrollAdministrationId\n\nAcquire the reports for either accumulations or balances at the payroll administration level. Currently this endpoint supports following report types to be requested:\n* baseForCalculationBalancesAtStartOfYear (grondslag begin jaar)\n\n* leaveBalancesAtStartOfYear (verlof begin jaar)\n\n* leaveAccrualWithinYear (opbouw verlof ulsa)\n',
        operationId: 'GetAccumulationsAndBalancesReportByPayrollAdministrationId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/annualpayrolltaxreturnreport',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetAnnualPayrollTaxReturnReportByPayrollAdministrationIdParams,
      query: ProvidersModel.GetAnnualPayrollTaxReturnReportByPayrollAdministrationIdQuery,
      headers: ProvidersModel.GetAnnualPayrollTaxReturnReportByPayrollAdministrationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetAnnualPayrollTaxReturnReportByPayrollAdministrationIdResponse400,
        401: ProvidersModel.GetAnnualPayrollTaxReturnReportByPayrollAdministrationIdResponse401,
        403: ProvidersModel.GetAnnualPayrollTaxReturnReportByPayrollAdministrationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll administration reports'],
        summary: 'Download annual payroll tax return report',
        description:
          '__Activity name :__ GetAnnualPayrollTaxReturnReportByPayrollAdministrationId\n\nAcquire the annual payroll tax return report (jaaroverzicht loongaangiftestaat) on payroll administration level, as generated by the reporting service.\n\n_Please note: this endpoint may only be used to acquire a report in the pdf-type format_ \n',
        operationId: 'GetAnnualPayrollTaxReturnReportByPayrollAdministrationId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/annualwagesheetreport',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetAnnualWagesheetReportByPayrollAdministrationIdParams,
      query: ProvidersModel.GetAnnualWagesheetReportByPayrollAdministrationIdQuery,
      headers: ProvidersModel.GetAnnualWagesheetReportByPayrollAdministrationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetAnnualWagesheetReportByPayrollAdministrationIdResponse400,
        401: ProvidersModel.GetAnnualWagesheetReportByPayrollAdministrationIdResponse401,
        403: ProvidersModel.GetAnnualWagesheetReportByPayrollAdministrationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll administration reports'],
        summary: 'Download annual wage sheet report',
        description:
          '__Activity name :__ GetAnnualWagesheetReportByPayrollAdministrationId\n\nAcquire the annual wage sheet report (verzamelloonstaat) on payroll administration level, as generated by the reporting service.\n\n__Note: __ For the querystring parameters take note of the following logic either reportYear has a value or start and endperiod have a value\n',
        operationId: 'GetAnnualWagesheetReportByPayrollAdministrationId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/apgpensiondeclarations',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetApgPensionDeclarationsByPayrollAdministrationIdParams,
      query: ProvidersModel.GetApgPensionDeclarationsByPayrollAdministrationIdQuery,
      headers: ProvidersModel.GetApgPensionDeclarationsByPayrollAdministrationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetApgPensionDeclarationsByPayrollAdministrationIdResponse400,
        401: ProvidersModel.GetApgPensionDeclarationsByPayrollAdministrationIdResponse401,
        403: ProvidersModel.GetApgPensionDeclarationsByPayrollAdministrationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Apg pension declaration'],
        summary: 'List of APG pension declarations for an administration',
        description:
          '__Activity name :__ GetApgPensionDeclarationsByPayrollAdministrationId\n\n\nA list of APG pension declarations for an administration\n',
        operationId: 'GetApgPensionDeclarationsByPayrollAdministrationId',
      },
    },
  )
  .post(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/apgpensiondeclarations/initiate',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostInitiateApgPensionDeclarationByPayrollAdministrationIdParams,
      headers: ProvidersModel.PostInitiateApgPensionDeclarationByPayrollAdministrationIdHeaders,
      response: {
        202: t.Void(),
        400: ProvidersModel.PostInitiateApgPensionDeclarationByPayrollAdministrationIdResponse400,
        401: ProvidersModel.PostInitiateApgPensionDeclarationByPayrollAdministrationIdResponse401,
        403: ProvidersModel.PostInitiateApgPensionDeclarationByPayrollAdministrationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Apg pension declaration'],
        summary: 'Initiate a APG pension declaration',
        description:
          '__Activity name :__ PostInitiateApgPensionDeclarationByPayrollAdministrationId\n\n\nInitiate the pension declaration for the next available period for the payrolladministration. Information about the next available periode can be obtained using the defaults endpoint (/defaults) \n',
        operationId: 'PostInitiateApgPensionDeclarationByPayrollAdministrationId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/attachmentsofearningsreport',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetAttachmentsOfEarningsReportByPayrollAdministrationIdParams,
      query: ProvidersModel.GetAttachmentsOfEarningsReportByPayrollAdministrationIdQuery,
      headers: ProvidersModel.GetAttachmentsOfEarningsReportByPayrollAdministrationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetAttachmentsOfEarningsReportByPayrollAdministrationIdResponse400,
        401: ProvidersModel.GetAttachmentsOfEarningsReportByPayrollAdministrationIdResponse401,
        403: ProvidersModel.GetAttachmentsOfEarningsReportByPayrollAdministrationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll administration reports'],
        summary: 'Download attachment of earnings report',
        description:
          '__Activity name :__ GetAttachmentsOfEarningsReportByPayrollAdministrationId\n\nDownload the attachment of earnings report for the administration\n',
        operationId: 'GetAttachmentsOfEarningsReportByPayrollAdministrationId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/auditTrail/PayrollPeriodData',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params:
        ProvidersModel.getProvidersEmployersPayrolladministrationsByPayrollAdministrationIdAuditTrailPayrollPeriodDataParams,
      query:
        ProvidersModel.getProvidersEmployersPayrolladministrationsByPayrollAdministrationIdAuditTrailPayrollPeriodDataQuery,
      headers:
        ProvidersModel.getProvidersEmployersPayrolladministrationsByPayrollAdministrationIdAuditTrailPayrollPeriodDataHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.getProvidersEmployersPayrolladministrationsByPayrollAdministrationIdAuditTrailPayrollPeriodDataResponse400,
        401: ProvidersModel.getProvidersEmployersPayrolladministrationsByPayrollAdministrationIdAuditTrailPayrollPeriodDataResponse401,
        403: ProvidersModel.getProvidersEmployersPayrolladministrationsByPayrollAdministrationIdAuditTrailPayrollPeriodDataResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Audit trail'],
        summary: 'Get payroll period data audit trail',
        description:
          '__Activity name :__ GetPayrollPeriodDataAuditTrailByPayrollAdministrationId\n\nGet the audit trail for the payroll period data. \n',
        operationId:
          'getProvidersEmployersPayrolladministrationsByPayrollAdministrationIdAuditTrailPayrollPeriodData',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/availablepayrollcomponentsets',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetAvailablePayrollComponentSetsByPayrollAdministrationIdParams,
      headers: ProvidersModel.GetAvailablePayrollComponentSetsByPayrollAdministrationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetAvailablePayrollComponentSetsByPayrollAdministrationIdResponse400,
        401: ProvidersModel.GetAvailablePayrollComponentSetsByPayrollAdministrationIdResponse401,
        403: ProvidersModel.GetAvailablePayrollComponentSetsByPayrollAdministrationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll component set'],
        summary: 'Available payroll component sets',
        description:
          '__Activity name :__ GetAvailablePayrollComponentSetsByPayrollAdministrationId\nGet the available payroll components sets that are available at this level.  A payroll component set defines a set of payroll components to be used as a sjabloon preventing the need for users to constatnly select the same set of payroll components. Payroll component set are commonly used when entering payroll period data (variabele gegevens) either for a single employment or for multiple employments (browser variabele gegevens). They are also used as a filter when exporting payroll run results.\n\nBoth at the provider level and payroll administration the user may define sets and which components it includes. This endpoint will return an aggregated view of the applicable sets and its corresponding component based on the defined sets at provider and administration level.\n',
        operationId: 'GetAvailablePayrollComponentSetsByPayrollAdministrationId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/deviatingpremiumswab',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetDeviatingPremiumsWabReportByPayrollAdministrationIdParams,
      query: ProvidersModel.GetDeviatingPremiumsWabReportByPayrollAdministrationIdQuery,
      headers: ProvidersModel.GetDeviatingPremiumsWabReportByPayrollAdministrationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetDeviatingPremiumsWabReportByPayrollAdministrationIdResponse400,
        401: ProvidersModel.GetDeviatingPremiumsWabReportByPayrollAdministrationIdResponse401,
        403: ProvidersModel.GetDeviatingPremiumsWabReportByPayrollAdministrationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll administration reports'],
        summary: 'Download WAB deviations report',
        description:
          '__Activity name :__ GetDeviatingPremiumsWabReportByPayrollAdministrationId\n\nThe percentage deviation between the contract hours and the actual standard hours to assess whether the low wab premium should be revised to the high wab premium.\n',
        operationId: 'GetDeviatingPremiumsWabReportByPayrollAdministrationId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/employmentPayrollDataAuditTrail',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetEmploymentPayrollDataAuditTrailByPayrollAdministrationIdParams,
      query: ProvidersModel.GetEmploymentPayrollDataAuditTrailByPayrollAdministrationIdQuery,
      headers: ProvidersModel.GetEmploymentPayrollDataAuditTrailByPayrollAdministrationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetEmploymentPayrollDataAuditTrailByPayrollAdministrationIdResponse400,
        401: ProvidersModel.GetEmploymentPayrollDataAuditTrailByPayrollAdministrationIdResponse401,
        403: ProvidersModel.GetEmploymentPayrollDataAuditTrailByPayrollAdministrationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Audit trail payroll run'],
        summary: 'Download the audit trail for the employment payroll data',
        description:
          '__Activity name :__ GetEmploymentPayrollDataAuditTrailByPayrollAdministrationId\n\nReturns the changes that were made in the payroll data for the employments. \n\nThis includes resources such as (allmost all payroll related resources except `payroll period data` which has its own audit trail download):\n- Wage\n- Working hours\n- Bennefits and deductions\n- Employment\n- Fiscal properties\n- Organizational entity',
        operationId: 'GetEmploymentPayrollDataAuditTrailByPayrollAdministrationId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/journalruns',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetJournalRunsByPayrollAdministrationIdParams,
      query: ProvidersModel.GetJournalRunsByPayrollAdministrationIdQuery,
      headers: ProvidersModel.GetJournalRunsByPayrollAdministrationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetJournalRunsByPayrollAdministrationIdResponse400,
        401: ProvidersModel.GetJournalRunsByPayrollAdministrationIdResponse401,
        403: ProvidersModel.GetJournalRunsByPayrollAdministrationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Journal run'],
        summary: 'List of journal runs for an administration',
        description:
          '__Activity name :__ GetJournalRunsByPayrollAdministrationId\n\nReturns the journal runs for a payroll administration.\n',
        operationId: 'GetJournalRunsByPayrollAdministrationId',
      },
    },
  )
  .post(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/journalruns/initiate',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostInitiateJournalRunByPayrollAdministrationIdParams,
      headers: ProvidersModel.PostInitiateJournalRunByPayrollAdministrationIdHeaders,
      response: {
        202: t.Void(),
        400: ProvidersModel.PostInitiateJournalRunByPayrollAdministrationIdResponse400,
        401: ProvidersModel.PostInitiateJournalRunByPayrollAdministrationIdResponse401,
        403: ProvidersModel.PostInitiateJournalRunByPayrollAdministrationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Journal run'],
        summary: 'Initiate journal run (journaliseren)',
        description:
          "__Activity name :__ PostInitiateJournalRunByPayrollAdministrationId This is a controller endpoint to perform an action.\n\nIn the older Loket GUI this specific action is referred to as 'journaliseren' If this action is performed succesfully the journal run will be created with status 0 and will be queud for processing. After the initiated run has been picked up and processed by the background process, then the status of the run will be changed accordingly.\n\nThis action may be performed for all payroll periods that are *available for the payroll administration* AND that meet one of the following requirements;\n* The payroll period is less then 7 years in the past\n* There is a journal profile configured for the given payroll period\n* There is an approved payroll run for the given payroll period that has no other journalruns except for failed or removed journalruns\n* All the payroll runs are processed in order so in order to start a journalrun the previous payrollrun (that should have a journalrun) has to have a succesfull journal run in order to start the next one\n\n__Metadata :__  No metadata endpoint available for this controller endpoint.\n\n__Defaults :__ Defaults endpoint is available for this controller endpoint by adding /defaults. Also, an endpoint is available to retrieve initiation values for a specific period.",
        operationId: 'PostInitiateJournalRunByPayrollAdministrationId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollPeriodDataAuditTrail',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetPayrollPeriodDataAuditTrailByPayrollAdministrationIdParams,
      query: ProvidersModel.GetPayrollPeriodDataAuditTrailByPayrollAdministrationIdQuery,
      headers: ProvidersModel.GetPayrollPeriodDataAuditTrailByPayrollAdministrationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetPayrollPeriodDataAuditTrailByPayrollAdministrationIdResponse400,
        401: ProvidersModel.GetPayrollPeriodDataAuditTrailByPayrollAdministrationIdResponse401,
        403: ProvidersModel.GetPayrollPeriodDataAuditTrailByPayrollAdministrationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Audit trail'],
        summary: 'Download the audit trail for the payroll period data',
        description:
          '__Activity name :__ GetPayrollPeriodDataAuditTrailByPayrollAdministrationId\n\nReturns the changes that were made in the payroll period data from the given start up to and including the given end date.',
        operationId: 'GetPayrollPeriodDataAuditTrailByPayrollAdministrationId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollPeriods/:payrollPeriodId/payrollperioddata',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetPayrollPeriodDataByPayrollAdministrationIdAndPayrollPeriodIdParams,
      query: ProvidersModel.GetPayrollPeriodDataByPayrollAdministrationIdAndPayrollPeriodIdQuery,
      headers:
        ProvidersModel.GetPayrollPeriodDataByPayrollAdministrationIdAndPayrollPeriodIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetPayrollPeriodDataByPayrollAdministrationIdAndPayrollPeriodIdResponse400,
        401: ProvidersModel.GetPayrollPeriodDataByPayrollAdministrationIdAndPayrollPeriodIdResponse401,
        403: ProvidersModel.GetPayrollPeriodDataByPayrollAdministrationIdAndPayrollPeriodIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll period data on administration level'],
        summary: 'List of payroll period data on payroll administration level',
        description:
          '__Activity name :__ GetPayrollPeriodDataByPayrollAdministrationIdAndPayrollPeriodId\n\nGet a list of all payroll period data for all the active employment in the given payroll period for the give payroll administration. Payroll period data relates to a single payroll period.\n\nThis endpoint only returns objects for which the employment meets the filter settings set at the user level. Note that filter settings are set for a user <-> employer <-> client combination.\n\n__Metadata :__  Possible options for the query string parameters can be acquired (GET) via the `/metadata` endpoint.  The URI for this endpoint is `../providers/employers/payrolladministrations/{payrollAdministrationId}/payrollPeriods/payrollperioddata/metadata`.\n\n__Defaults :__ Default values for the query string parameters can be acquired via the `/defaults` endpoint.  The URI for this endpoint is `../providers/employers/payrolladministrations/{payrollAdministrationId}/payrollPeriods/payrollperioddata/defaults`.\n',
        operationId: 'GetPayrollPeriodDataByPayrollAdministrationIdAndPayrollPeriodId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrolladministrationsettingsreport',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetPayrollAdministrationSettingsReportByPayrollAdministrationIdParams,
      query: ProvidersModel.GetPayrollAdministrationSettingsReportByPayrollAdministrationIdQuery,
      headers:
        ProvidersModel.GetPayrollAdministrationSettingsReportByPayrollAdministrationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetPayrollAdministrationSettingsReportByPayrollAdministrationIdResponse400,
        401: ProvidersModel.GetPayrollAdministrationSettingsReportByPayrollAdministrationIdResponse401,
        403: ProvidersModel.GetPayrollAdministrationSettingsReportByPayrollAdministrationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll administration reports'],
        summary: 'Download payroll administration configuration report',
        description:
          '__Activity name :__ GetPayrollAdministrationSettingsReportByPayrollAdministrationId\n\nAcquire the payroll administration configuration report (overzicht inrichting salarisverwerking) on payroll administration level for a year, as generated by the reporting service.\n\n_Please note: this endpoint may only be used to acquire a report in the pdf-type format_ \n',
        operationId: 'GetPayrollAdministrationSettingsReportByPayrollAdministrationId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollcomponents/year/:year',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetPayrollComponentsByPayrollAdministrationIdAndYearParams,
      headers: ProvidersModel.GetPayrollComponentsByPayrollAdministrationIdAndYearHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetPayrollComponentsByPayrollAdministrationIdAndYearResponse400,
        401: ProvidersModel.GetPayrollComponentsByPayrollAdministrationIdAndYearResponse401,
        403: ProvidersModel.GetPayrollComponentsByPayrollAdministrationIdAndYearResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll components'],
        summary: 'Payroll components',
        description:
          '__Activity name :__ GetPayrollComponentsByPayrollAdministrationIdAndYear\nGet the available payroll components for an administration. \n',
        operationId: 'GetPayrollComponentsByPayrollAdministrationIdAndYear',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollperiods',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetPayrollPeriodsByPayrollAdministrationIdParams,
      headers: ProvidersModel.GetPayrollPeriodsByPayrollAdministrationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetPayrollPeriodsByPayrollAdministrationIdResponse400,
        401: ProvidersModel.GetPayrollPeriodsByPayrollAdministrationIdResponse401,
        403: ProvidersModel.GetPayrollPeriodsByPayrollAdministrationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll periods'],
        summary: 'List of all available payroll periods and runs',
        description:
          '__Activity name :__ GetPayrollPeriodsByPayrollAdministrationId\n\nReturns a list of all payroll periods available for the given payroll administration \n',
        operationId: 'GetPayrollPeriodsByPayrollAdministrationId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollperiods/compare',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetComparePayrollPeriodsByPayrollAdministrationIdParams,
      query: ProvidersModel.GetComparePayrollPeriodsByPayrollAdministrationIdQuery,
      headers: ProvidersModel.GetComparePayrollPeriodsByPayrollAdministrationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetComparePayrollPeriodsByPayrollAdministrationIdResponse400,
        401: ProvidersModel.GetComparePayrollPeriodsByPayrollAdministrationIdResponse401,
        403: ProvidersModel.GetComparePayrollPeriodsByPayrollAdministrationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll results'],
        summary: 'Get the results of the given payroll period and the one before',
        description:
          '__Activity name :__ GetComparePayrollPeriodsByPayrollAdministrationId  \n\nReturns the results of given payroll period and the one before so a comparison can be made. Currently only the components 260, 495, 257 are returned \n',
        operationId: 'GetComparePayrollPeriodsByPayrollAdministrationId',
      },
    },
  )
  .post(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollperiods/initialise',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostInitialisePayrollPeriodByPayrollAdministrationIdParams,
      headers: ProvidersModel.PostInitialisePayrollPeriodByPayrollAdministrationIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostInitialisePayrollPeriodByPayrollAdministrationIdResponse400,
        401: ProvidersModel.PostInitialisePayrollPeriodByPayrollAdministrationIdResponse401,
        403: ProvidersModel.PostInitialisePayrollPeriodByPayrollAdministrationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Initialise Payroll Period'],
        summary: 'Initialise Payroll Period (automatische processen)',
        description:
          "__Activity name :__ PostInitialisePayrollPeriodByPayrollAdministrationId This is a controller endpoint to perform an action.\n\n\nIn the older Loket GUI this specific action is referred to as 'Automatische processen activeren'. If this action is performed for the chosen payroll period then certain calculations will be performed on the background. The execution depends on the input parameters and the payroll configuration in the given situation.\n\n\nThis action may be performed for all payroll periods that are available for the payroll administration AND that meet one of the following requirements;\n* Payroll periods for which an approved payroll run (status = 9) is available\n* The very first payroll period in time that does not yet have an approved payroll run(i.e. last payroll period with approved run + 1). Within each year, if available.\n\nIn practice, in many instances the second option will be most relevant. Please note that if the action is performed for a year that is not the current active year of payrolling, then the resulting changes may not be fully processed in regards to the full payroll process.\n\n\n__Metadata :__  No metadata endpoint available for this controller endpoint.\n\n__Defaults :__ Defaults endpoint is available for this controller endpoint.",
        operationId: 'PostInitialisePayrollPeriodByPayrollAdministrationId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollperiods/minimized',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetPayrollPeriodsMinimizedByPayrollAdministrationIdParams,
      headers: ProvidersModel.GetPayrollPeriodsMinimizedByPayrollAdministrationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetPayrollPeriodsMinimizedByPayrollAdministrationIdResponse400,
        401: ProvidersModel.GetPayrollPeriodsMinimizedByPayrollAdministrationIdResponse401,
        403: ProvidersModel.GetPayrollPeriodsMinimizedByPayrollAdministrationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll periods'],
        summary: 'List of all available payroll periods',
        description:
          '__Activity name :__ GetPayrollPeriodsMinimizedByPayrollAdministrationId\n\nReturns a list of all payroll periods available for the given payroll administration \n',
        operationId: 'GetPayrollPeriodsMinimizedByPayrollAdministrationId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollperiods/:payrollPeriodId/payrollresults',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params:
        ProvidersModel.GetPayrollPeriodResultsByPayrollAdministrationIdAndPayrollPeriodIdParams,
      query: ProvidersModel.GetPayrollPeriodResultsByPayrollAdministrationIdAndPayrollPeriodIdQuery,
      headers:
        ProvidersModel.GetPayrollPeriodResultsByPayrollAdministrationIdAndPayrollPeriodIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetPayrollPeriodResultsByPayrollAdministrationIdAndPayrollPeriodIdResponse400,
        401: ProvidersModel.GetPayrollPeriodResultsByPayrollAdministrationIdAndPayrollPeriodIdResponse401,
        403: ProvidersModel.GetPayrollPeriodResultsByPayrollAdministrationIdAndPayrollPeriodIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll results'],
        summary: 'Get payroll results for the given payroll period',
        description:
          "__Activity name :__ GetPayrollPeriodResultsByPayrollAdministrationIdAndPayrollPeriodId  \n  \n\nReturns the payroll results for the payroll period.\n\n__Note :__ This endpoint is related to the `GetPayrollRunResultsByPayrollRunId` endpoint.\nBoth endpoints return the same output just in a different way. This endpoint returns the current state of the payroll results for the given period where as `GetPayrollRunResultsByPayrollRunId` returns the payroll results for the given payroll run (a payroll run can contain payroll results for multiple payroll periods). It's posible for payroll results to be created after the end of the payroll period it zelf. For example, the payroll periode 01-2020 ends at 31-01-2020 (in case of a monthly payroll period) it is posible that the payroll run for period 07-2020 contains payroll results for the period 01-2020 due to a retroactivity change for that period. This change in the payroll run for payroll period 07-2020 would require the system to reaquire the results for period 01-2020 (as they changed).\n",
        operationId: 'GetPayrollPeriodResultsByPayrollAdministrationIdAndPayrollPeriodId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollprocessoverview',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetPayrollProcessOverviewByPayrollAdministrationIdParams,
      query: ProvidersModel.GetPayrollProcessOverviewByPayrollAdministrationIdQuery,
      headers: ProvidersModel.GetPayrollProcessOverviewByPayrollAdministrationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetPayrollProcessOverviewByPayrollAdministrationIdResponse400,
        401: ProvidersModel.GetPayrollProcessOverviewByPayrollAdministrationIdResponse401,
        403: ProvidersModel.GetPayrollProcessOverviewByPayrollAdministrationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll administration process overview'],
        summary: 'Process Information about a payroll on administration level',
        description:
          '__Activity name :__ GetPayrollProcessOverviewByPayrollAdministrationId\n\nGet an overview of the status and possible actions for the specified period, including the preceding and subsequent period. The overview contains information about: payroll runs, payroll tax return and pension.\n__Metadata :__  Possible options for the query string parameters can be acquired (GET) via the `/metadata` endpoint.  The URI for this endpoint is `../providers/employers/payrolladministrations/{payrollAdministrationId}/payrollprocessoverview/metadata`.\n\n__Defaults :__ Default values for the query string parameters can be acquired via the `/defaults` endpoint.  The URI for this endpoint is `../providers/employers/payrolladministrations/{payrollAdministrationId}/payrollprocessoverview/defaults`.\n',
        operationId: 'GetPayrollProcessOverviewByPayrollAdministrationId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollruns',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetPayrollRunsByPayrollAdministrationIdParams,
      query: ProvidersModel.GetPayrollRunsByPayrollAdministrationIdQuery,
      headers: ProvidersModel.GetPayrollRunsByPayrollAdministrationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetPayrollRunsByPayrollAdministrationIdResponse400,
        401: ProvidersModel.GetPayrollRunsByPayrollAdministrationIdResponse401,
        403: ProvidersModel.GetPayrollRunsByPayrollAdministrationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll run'],
        summary: 'List of payroll runs for an administration',
        description:
          '__Activity name :__ GetPayrollRunsByPayrollAdministrationId\n\nA list of payroll runs for an administration\n',
        operationId: 'GetPayrollRunsByPayrollAdministrationId',
      },
    },
  )
  .post(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollruns/initiate',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostInitiatePayrollRunByPayrollAdministrationIdParams,
      headers: ProvidersModel.PostInitiatePayrollRunByPayrollAdministrationIdHeaders,
      response: {
        202: t.Void(),
        400: ProvidersModel.PostInitiatePayrollRunByPayrollAdministrationIdResponse400,
        401: ProvidersModel.PostInitiatePayrollRunByPayrollAdministrationIdResponse401,
        403: ProvidersModel.PostInitiatePayrollRunByPayrollAdministrationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Initiate payroll run'],
        summary: 'Initiate payroll run (verlonen)',
        description:
          "__Activity name :__ PostInitiatePayrollRunByPayrollAdministrationId This is a controller endpoint to perform an action.\n\nIn the older Loket GUI this specific action is referred to as respectively 'Verlonen' / 'Verlonen periode zonder personeel' / 'Verlonen voorgaande jaren' . If this action is performed succesfully then the payroll run will be created with status 0 and will be cued for further processing. The further processing depends on the input parameters and the payroll configuration in the given situation. After the initiated run has been picked up and processed by the background process, then the status of the run will be changed accordingly.\n\nThis action may be performed for all payroll periods that are *available for the payroll administration* AND that meet one of the following requirements;\n\nIf typeOfInitiation = 'regular' (Verlonen);\n* The very last payroll period for which an approved payroll run (status = 9) is available. Within the given year of payrolling. (This would functionally be a so-called 'correction' run)\n* The very first payroll period in time that does not yet have an approved payroll run (i.e. last payroll period with approved run + 1). Within the given year of payrolling, if available\n* The provided year may be a maximum of 7 years in the past (based on current datetime)\n\nIf typeOfInitiation = 'withoutEmploymentData' (Verlonen zonder personeel);\n* The very first payroll period in time that does not yet have an approved payroll run (i.e. last payroll period with approved run + 1). Within the active year of payrolling\n* Please note that if this type is selected then the following fields must ALL be set to null; sendEmailToEmployee, textPaySlip, textTariffPaySlip, textPayment, emailAdressPayrollRunStarted, emailFinishedPayrollRun\n\n\nIn general;\n* It is not possible to initiate a new payroll run if there is currently a payroll run with status 0  (to be processed) or 1 (awaiting approval) within the payroll administation.\n\n\n__Metadata :__  No metadata endpoint available for this controller endpoint.\n\n__Defaults :__ Defaults endpoint is available for this controller endpoint by adding /defaults. Also, an endpoint is available to retrieve initiation values for a specific period.",
        operationId: 'PostInitiatePayrollRunByPayrollAdministrationId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrollruns/:periodId/initiationvalues',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params:
        ProvidersModel.GetPayrollrunInitiationvaluesByPayrollAdministrationIdAndPeriodIdParams,
      query: ProvidersModel.GetPayrollrunInitiationvaluesByPayrollAdministrationIdAndPeriodIdQuery,
      headers:
        ProvidersModel.GetPayrollrunInitiationvaluesByPayrollAdministrationIdAndPeriodIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetPayrollrunInitiationvaluesByPayrollAdministrationIdAndPeriodIdResponse400,
        401: ProvidersModel.GetPayrollrunInitiationvaluesByPayrollAdministrationIdAndPeriodIdResponse401,
        403: ProvidersModel.GetPayrollrunInitiationvaluesByPayrollAdministrationIdAndPeriodIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Initiate payroll run'],
        summary: 'Initiationvalues of a payrollrun',
        description:
          '__Activity name :__ GetPayrollrunInitiationvaluesByPayrollAdministrationIdAndPeriodId \n\nGet the initiation values for initiating a payrollrun for a specific period.\n',
        operationId: 'GetPayrollrunInitiationvaluesByPayrollAdministrationIdAndPeriodId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrolltaxreturns',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetPayrollTaxReturnsByPayrollAdministrationIdParams,
      query: ProvidersModel.GetPayrollTaxReturnsByPayrollAdministrationIdQuery,
      headers: ProvidersModel.GetPayrollTaxReturnsByPayrollAdministrationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetPayrollTaxReturnsByPayrollAdministrationIdResponse400,
        401: ProvidersModel.GetPayrollTaxReturnsByPayrollAdministrationIdResponse401,
        403: ProvidersModel.GetPayrollTaxReturnsByPayrollAdministrationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll tax return'],
        summary: 'List of tax returns for an administration',
        description:
          '__Activity name :__ GetPayrollTaxReturnsByPayrollAdministrationId\n\nA list of tax returns for an administration\n',
        operationId: 'GetPayrollTaxReturnsByPayrollAdministrationId',
      },
    },
  )
  .post(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrolltaxreturns/initiate',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostInitiatePayrollTaxReturnByPayrollAdministrationIdParams,
      headers: ProvidersModel.PostInitiatePayrollTaxReturnByPayrollAdministrationIdHeaders,
      response: {
        202: t.Void(),
        400: ProvidersModel.PostInitiatePayrollTaxReturnByPayrollAdministrationIdResponse400,
        401: ProvidersModel.PostInitiatePayrollTaxReturnByPayrollAdministrationIdResponse401,
        403: ProvidersModel.PostInitiatePayrollTaxReturnByPayrollAdministrationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Initiate payroll tax return'],
        summary: 'Initiate payroll tax return (aanmaken loonaangifte)',
        description:
          "__Activity name :__ PostInitiatePayrollTaxReturnByPayrollAdministrationId\n\nThis is a controller endpoint to perform an action. \n\n\n __Metadata :__  \n There is a metadata endpoint that will return process information rather then true metadata. \n This endpoint is available by simply adding /metadata behind the URI.\n\n\n __Defaults :__ Default values for a new object can be acquired (GET) by adding `/defaults' to the POST URL. ",
        operationId: 'PostInitiatePayrollTaxReturnByPayrollAdministrationId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/payrolltaxreturns/:payrolltaxreturnId/sepafile',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetSepaFileByPayrollAdministrationIdAndPayrollTaxReturnIdParams,
      query: ProvidersModel.GetSepaFileByPayrollAdministrationIdAndPayrollTaxReturnIdQuery,
      headers: ProvidersModel.GetSepaFileByPayrollAdministrationIdAndPayrollTaxReturnIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetSepaFileByPayrollAdministrationIdAndPayrollTaxReturnIdResponse400,
        401: ProvidersModel.GetSepaFileByPayrollAdministrationIdAndPayrollTaxReturnIdResponse401,
        403: ProvidersModel.GetSepaFileByPayrollAdministrationIdAndPayrollTaxReturnIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll tax return downloads'],
        summary: 'Download the SEPA file for a payroll tax return',
        description:
          '__Activity name :__ GetSepaFileByPayrollAdministrationIdAndPayrollTaxReturnId\n\nGet the Sepa file for the payroll tax return\n',
        operationId: 'GetSepaFileByPayrollAdministrationIdAndPayrollTaxReturnId',
      },
    },
  )
  .post(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/periodreadyforpayroll',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostPeriodReadyForPayrollByPayrollAdministrationIdParams,
      headers: ProvidersModel.PostPeriodReadyForPayrollByPayrollAdministrationIdHeaders,
      response: {
        202: ProvidersModel.PostPeriodReadyForPayrollByPayrollAdministrationIdResponse202,
        400: ProvidersModel.PostPeriodReadyForPayrollByPayrollAdministrationIdResponse400,
        401: ProvidersModel.PostPeriodReadyForPayrollByPayrollAdministrationIdResponse401,
        403: ProvidersModel.PostPeriodReadyForPayrollByPayrollAdministrationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Period ready for payroll'],
        summary: 'Send an email to inform the salary administrator',
        description:
          '__Activity name :__ PostPeriodReadyForPayrollByPayrollAdministrationId\n\nSend an email to inform that the period is ready for payrolling.\n',
        operationId: 'PostPeriodReadyForPayrollByPayrollAdministrationId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/upapensiondeclarations',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetUpaPensionDeclarationsByPayrollAdministrationIdParams,
      query: ProvidersModel.GetUpaPensionDeclarationsByPayrollAdministrationIdQuery,
      headers: ProvidersModel.GetUpaPensionDeclarationsByPayrollAdministrationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetUpaPensionDeclarationsByPayrollAdministrationIdResponse400,
        401: ProvidersModel.GetUpaPensionDeclarationsByPayrollAdministrationIdResponse401,
        403: ProvidersModel.GetUpaPensionDeclarationsByPayrollAdministrationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Upa pension declaration'],
        summary: 'List of UPA pension declarations',
        description:
          '__Activity name :__ GetUpaPensionDeclarationsByPayrollAdministrationId\n\nA list of UPA pension declarations for an administration\n',
        operationId: 'GetUpaPensionDeclarationsByPayrollAdministrationId',
      },
    },
  )
  .post(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/upapensiondeclarations/initiate',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostInitiateUpaPensionDeclarationByPayrollAdministrationIdParams,
      headers: ProvidersModel.PostInitiateUpaPensionDeclarationByPayrollAdministrationIdHeaders,
      response: {
        202: t.Void(),
        400: ProvidersModel.PostInitiateUpaPensionDeclarationByPayrollAdministrationIdResponse400,
        401: ProvidersModel.PostInitiateUpaPensionDeclarationByPayrollAdministrationIdResponse401,
        403: ProvidersModel.PostInitiateUpaPensionDeclarationByPayrollAdministrationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Upa pension declaration'],
        summary: 'Initiate a UPA pension declaration',
        description:
          '__Activity name :__ PostInitiateUpaPensionDeclarationByPayrollAdministrationId\n\nInitiate the pension declaration for the next available period for the payrolladministration. Information about the next available periode can be obtained using the defaults endpoint (/defaults) \n',
        operationId: 'PostInitiateUpaPensionDeclarationByPayrollAdministrationId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/yearendstatements',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetYearEndStatementsByPayrollAdministrationIdParams,
      query: ProvidersModel.GetYearEndStatementsByPayrollAdministrationIdQuery,
      headers: ProvidersModel.GetYearEndStatementsByPayrollAdministrationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetYearEndStatementsByPayrollAdministrationIdResponse400,
        401: ProvidersModel.GetYearEndStatementsByPayrollAdministrationIdResponse401,
        403: ProvidersModel.GetYearEndStatementsByPayrollAdministrationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Year-end statement at administration level'],
        summary: 'Year-end statements for the payroll administration',
        description:
          '__Activity name :__ GetYearEndStatementsByPayrollAdministrationId\n\nGet a list of year-end statements (i.e. list of years for which year-end statements are available) for a payrolladministration.\n\nThe year-end statements at administration level are effectively a collection of year-end statements for its underlying employments. However it may also be required at the administration level in one call.\n',
        operationId: 'GetYearEndStatementsByPayrollAdministrationId',
      },
    },
  )
  .get(
    '/providers/employers/payrolladministrations/:payrollAdministrationId/yearendstatements/:year',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetYearEndStatementForYearByPayrollAdministrationIdParams,
      query: ProvidersModel.GetYearEndStatementForYearByPayrollAdministrationIdQuery,
      headers: ProvidersModel.GetYearEndStatementForYearByPayrollAdministrationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetYearEndStatementForYearByPayrollAdministrationIdResponse400,
        401: ProvidersModel.GetYearEndStatementForYearByPayrollAdministrationIdResponse401,
        403: ProvidersModel.GetYearEndStatementForYearByPayrollAdministrationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Year-end statement at administration level'],
        summary: 'Download year-end statement of a payroll administration for a year',
        description:
          '__Activity name :__ GetYearEndStatementForYearByPayrollAdministrationId\n\nDownload the year-end statements of a payroll administration (of its underlying employment) for a year.\n\nThe year-end statements at administration level are effectively a collection of year-end statements for its underlying employments. With this endpoint it may also be required at the administration level in one call.\n\n_Please note: this endpoint may only be used to acquire a report in the pdf-type format_ \n',
        operationId: 'GetYearEndStatementForYearByPayrollAdministrationId',
      },
    },
  )
  .get('/providers/employers/users/downloadrequests', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ProvidersModel.GetDownloadRequestsByBearerTokenQuery,
    headers: ProvidersModel.GetDownloadRequestsByBearerTokenHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetDownloadRequestsByBearerTokenResponse400,
      401: ProvidersModel.GetDownloadRequestsByBearerTokenResponse401,
      403: ProvidersModel.GetDownloadRequestsByBearerTokenResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Download request'],
      summary: 'List of download requests for an employment',
      description:
        '__Activity name:__ GetDownloadRequestsByBearerToken\n    \n\nGet the list of download requests for an employment\n\n__Note:__ The module (product) has to be activited for all the employers the user has access to. The same holds true for the permissions (rechten) of the users for these employers.\n',
      operationId: 'GetDownloadRequestsByBearerToken',
    },
  })
  .post('/providers/employers/users/downloadrequests', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ProvidersModel.PostDownloadRequestByBearerTokenHeaders,
    response: {
      201: t.Void(),
      400: ProvidersModel.PostDownloadRequestByBearerTokenResponse400,
      401: ProvidersModel.PostDownloadRequestByBearerTokenResponse401,
      403: ProvidersModel.PostDownloadRequestByBearerTokenResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Download request'],
      summary: 'Create a download request',
      description:
        '__Activity name:__ PostDownloadRequestByBearerToken\n    \n\nCreate a download request for an employment\n',
      operationId: 'PostDownloadRequestByBearerToken',
    },
  })
  .get(
    '/providers/employers/users/downloadrequests/:downloadRequestId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetDownloadRequestByDownloadRequestIdParams,
      headers: ProvidersModel.GetDownloadRequestByDownloadRequestIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetDownloadRequestByDownloadRequestIdResponse400,
        401: ProvidersModel.GetDownloadRequestByDownloadRequestIdResponse401,
        403: ProvidersModel.GetDownloadRequestByDownloadRequestIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Download request'],
        summary: 'Details of a download request record',
        description:
          '__Activity name:__ GetDownloadRequestByDownloadRequestId\n\nGet the details of a download request record\n',
        operationId: 'GetDownloadRequestByDownloadRequestId',
      },
    },
  )
  .delete(
    '/providers/employers/users/downloadrequests/:downloadRequestId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteDownloadRequestByDownloadRequestIdParams,
      headers: ProvidersModel.DeleteDownloadRequestByDownloadRequestIdHeaders,
      response: {
        200: ProvidersModel.DeleteDownloadRequestByDownloadRequestIdResponse200,
        400: ProvidersModel.DeleteDownloadRequestByDownloadRequestIdResponse400,
        401: ProvidersModel.DeleteDownloadRequestByDownloadRequestIdResponse401,
        403: ProvidersModel.DeleteDownloadRequestByDownloadRequestIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Download request'],
        summary: 'Delete a specific download request record',
        description:
          '__Activity name:__ DeleteDownloadRequestByDownloadRequestId\n\nDelete a download request for the employment\n',
        operationId: 'DeleteDownloadRequestByDownloadRequestId',
      },
    },
  )
  .get(
    '/providers/employers/users/downloadrequests/:downloadRequestId/file',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetFileByDownloadRequestIdParams,
      headers: ProvidersModel.GetFileByDownloadRequestIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetFileByDownloadRequestIdResponse400,
        401: ProvidersModel.GetFileByDownloadRequestIdResponse401,
        403: ProvidersModel.GetFileByDownloadRequestIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Download request'],
        summary: 'Download file of download request',
        description:
          '__Activity name:__ GetFileByDownloadRequestId\n\nDownload the file of a download request record\n',
        operationId: 'GetFileByDownloadRequestId',
      },
    },
  )
  .get(
    '/providers/employers/users/:employerUserId/configuredexternaltenant',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetConfiguredExternalTenantByEmployerUserIdParams,
      query: ProvidersModel.GetConfiguredExternalTenantByEmployerUserIdQuery,
      headers: ProvidersModel.GetConfiguredExternalTenantByEmployerUserIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetConfiguredExternalTenantByEmployerUserIdResponse400,
        401: ProvidersModel.GetConfiguredExternalTenantByEmployerUserIdResponse401,
        403: ProvidersModel.GetConfiguredExternalTenantByEmployerUserIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['External tenant employer user'],
        summary: 'Configured external tenant for an employer user',
        description:
          '__Activity name :__ GetConfiguredExternalTenantByEmployerUserId\n\n\n Get the external tenant that is configured for this specific user. \n',
        operationId: 'GetConfiguredExternalTenantByEmployerUserId',
      },
    },
  )
  .patch(
    '/providers/employers/users/:employerUserId/configuredexternaltenant',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PatchConfiguredExternalTenantByEmployerUserIdParams,
      headers: ProvidersModel.PatchConfiguredExternalTenantByEmployerUserIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PatchConfiguredExternalTenantByEmployerUserIdResponse400,
        401: ProvidersModel.PatchConfiguredExternalTenantByEmployerUserIdResponse401,
        403: ProvidersModel.PatchConfiguredExternalTenantByEmployerUserIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['External tenant employer user'],
        summary: 'Add an external tenant for an employer user',
        description:
          '__Activity name :__ PatchConfiguredExternalTenantByEmployerUserId\n\n__Metadata :__  N/A.\n\n__Defaults :__ N/A.\n\nModify an external tenant to the list of an configured external tenants for an employer user.\nAn configured external tenant may be removed by sending a request body with both an empty externalTenant object and an empty externalUser object.\n',
        operationId: 'PatchConfiguredExternalTenantByEmployerUserId',
      },
    },
  )
  .get('/providers/employers/users/:employerUserId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetEmployerUserByUserIdParams,
    headers: ProvidersModel.GetEmployerUserByUserIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetEmployerUserByUserIdResponse400,
      401: ProvidersModel.GetEmployerUserByUserIdResponse401,
      403: ProvidersModel.GetEmployerUserByUserIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employer user'],
      summary: 'Details of an user',
      description: '__Activity name :__ GetEmployerUserByUserId\n\nGet the details of an user\n',
      operationId: 'GetEmployerUserByUserId',
    },
  })
  .put('/providers/employers/users/:employerUserId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PutEmployerUserByUserIdParams,
    headers: ProvidersModel.PutEmployerUserByUserIdHeaders,
    response: {
      202: ProvidersModel.PutEmployerUserByUserIdResponse202,
      400: ProvidersModel.PutEmployerUserByUserIdResponse400,
      401: ProvidersModel.PutEmployerUserByUserIdResponse401,
      403: ProvidersModel.PutEmployerUserByUserIdResponse403,
      404: t.Void(),
      409: ProvidersModel.PutEmployerUserByUserIdResponse409,
      500: t.Void(),
    },
    detail: {
      tags: ['Employer user'],
      summary: 'Edit the details of an user',
      description:
        "__Activity name :__ PutEmployerUserByUserId\n\n__Metadata :__  Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL.\n\nEdit the details of an user\n",
      operationId: 'PutEmployerUserByUserId',
    },
  })
  .delete('/providers/employers/users/:employerUserId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.DeleteEmployerUserByUserIdParams,
    headers: ProvidersModel.DeleteEmployerUserByUserIdHeaders,
    response: {
      200: ProvidersModel.DeleteEmployerUserByUserIdResponse200,
      400: ProvidersModel.DeleteEmployerUserByUserIdResponse400,
      401: ProvidersModel.DeleteEmployerUserByUserIdResponse401,
      403: ProvidersModel.DeleteEmployerUserByUserIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employer user'],
      summary: 'Delete a specific user record',
      description: '__Activity name :__ DeleteEmployerUserByUserId\n\nDelete an existing user\n',
      operationId: 'DeleteEmployerUserByUserId',
    },
  })
  .patch('/providers/employers/users/:employerUserId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PatchEmployerUserInviteByUserIdParams,
    headers: ProvidersModel.PatchEmployerUserInviteByUserIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.PatchEmployerUserInviteByUserIdResponse400,
      401: ProvidersModel.PatchEmployerUserInviteByUserIdResponse401,
      403: ProvidersModel.PatchEmployerUserInviteByUserIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employer user'],
      summary: 'Resend or change the status of an invite for an employer user.',
      description:
        "__Activity name :__ PatchEmployerUserInviteByUserId\n\n__Metadata :__  Possible options for fields of the type 'metadata' can be acquired via /providers/employers/{employerId}/users/metadata\n\n__Defaults :__ No defaults\n\nResend or change the status of an invite for an employer user. \n",
      operationId: 'PatchEmployerUserInviteByUserId',
    },
  })
  .get('/providers/employers/users/:employerUserId/employers', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetLinkedEmployersByUserIdParams,
    query: ProvidersModel.GetLinkedEmployersByUserIdQuery,
    headers: ProvidersModel.GetLinkedEmployersByUserIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetLinkedEmployersByUserIdResponse400,
      401: ProvidersModel.GetLinkedEmployersByUserIdResponse401,
      403: ProvidersModel.GetLinkedEmployersByUserIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Linked employers'],
      summary: 'List of employers linked to the user',
      description:
        '__Activity name :__ GetLinkedEmployersByUserId\n\n\n List of employers accessible by the user\n',
      operationId: 'GetLinkedEmployersByUserId',
    },
  })
  .get('/providers/employers/users/:employerUserId/integrations', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetEmployerUserIntegrationsByUserIdParams,
    headers: ProvidersModel.GetEmployerUserIntegrationsByUserIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetEmployerUserIntegrationsByUserIdResponse400,
      401: ProvidersModel.GetEmployerUserIntegrationsByUserIdResponse401,
      403: ProvidersModel.GetEmployerUserIntegrationsByUserIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['User'],
      summary: 'List of all the integrations for the employer user',
      description:
        '__Activity name:__ GetEmployerUserIntegrationsByUserId\n    \n\nList of all the integrations for the employer user\n',
      operationId: 'GetEmployerUserIntegrationsByUserId',
    },
  })
  .put(
    '/providers/employers/users/:employerUserId/integrations/:applicationId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutEmployerUserIntegrationByIntegrationIdParams,
      headers: ProvidersModel.PutEmployerUserIntegrationByIntegrationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutEmployerUserIntegrationByIntegrationIdResponse400,
        401: ProvidersModel.PutEmployerUserIntegrationByIntegrationIdResponse401,
        403: ProvidersModel.PutEmployerUserIntegrationByIntegrationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['User'],
        summary: 'Change an integration',
        description:
          '__Activity name :__ PutEmployerUserIntegrationByUserIdAndApplicationId\n\nChange the integration\n',
        operationId: 'PutEmployerUserIntegrationByIntegrationId',
      },
    },
  )
  .delete(
    '/providers/employers/users/:employerUserId/integrations/:applicationId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteEmployerUserIntegrationByUserIdAndApplicationIdParams,
      headers: ProvidersModel.DeleteEmployerUserIntegrationByUserIdAndApplicationIdHeaders,
      response: {
        200: ProvidersModel.DeleteEmployerUserIntegrationByUserIdAndApplicationIdResponse200,
        400: ProvidersModel.DeleteEmployerUserIntegrationByUserIdAndApplicationIdResponse400,
        401: ProvidersModel.DeleteEmployerUserIntegrationByUserIdAndApplicationIdResponse401,
        403: ProvidersModel.DeleteEmployerUserIntegrationByUserIdAndApplicationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['User'],
        summary: 'Delete an integration',
        description:
          '__Activity name:__ DeleteEmployerUserIntegrationByUserIdAndApplicationId\n\nDelete an integration\n',
        operationId: 'DeleteEmployerUserIntegrationByUserIdAndApplicationId',
      },
    },
  )
  .get(
    '/providers/employers/users/:employerUserId/integrations/:applicationId/logo',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetEmployerUserIntegrationLogoByUserIdAndApplicationIdParams,
      headers: ProvidersModel.GetEmployerUserIntegrationLogoByUserIdAndApplicationIdHeaders,
      response: {
        200: t.Void(),
        400: t.Void(),
        401: ProvidersModel.GetEmployerUserIntegrationLogoByUserIdAndApplicationIdResponse401,
        403: ProvidersModel.GetEmployerUserIntegrationLogoByUserIdAndApplicationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['User'],
        summary: 'Download the application logo',
        description:
          '__Activity name :__ GetEmployerUserIntegrationLogoByUserIdAndApplicationId\n\nThis activity is listed twice in the documentation due to the specified version caching path parameter. Including or exluding this parameter results in slightly different behaviour.\n\n__Caching:__ This resource changes very infrequently and can be cached for a longer time.\n\nGet the logo of the application. In case no logo is know the service will return a 404.',
        operationId: 'GetEmployerUserIntegrationLogoByUserIdAndApplicationId',
      },
    },
  )
  .get(
    '/providers/employers/users/:employerUserId/notificationsettings',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetEmployerUserNotificationSettingsByUserIdParams,
      query: ProvidersModel.GetEmployerUserNotificationSettingsByUserIdQuery,
      headers: ProvidersModel.GetEmployerUserNotificationSettingsByUserIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetEmployerUserNotificationSettingsByUserIdResponse400,
        401: ProvidersModel.GetEmployerUserNotificationSettingsByUserIdResponse401,
        403: ProvidersModel.GetEmployerUserNotificationSettingsByUserIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Employer user notification settings'],
        summary: 'The notification settings for the user',
        description:
          '__Activity name :__ GetEmployerUserNotificationSettingsByUserId \n\n\n List the configuration per notification for the user\n',
        operationId: 'GetEmployerUserNotificationSettingsByUserId',
      },
    },
  )
  .patch(
    '/providers/employers/users/:employerUserId/notificationsettings',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PatchEmployerUserNotificationSettingsByUserIdParams,
      headers: ProvidersModel.PatchEmployerUserNotificationSettingsByUserIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PatchEmployerUserNotificationSettingsByUserIdResponse400,
        401: ProvidersModel.PatchEmployerUserNotificationSettingsByUserIdResponse401,
        403: ProvidersModel.PatchEmployerUserNotificationSettingsByUserIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Employer user notification settings'],
        summary: 'Manage the employer user notification settings',
        description:
          '__Activity name :__ PatchEmployerUserNotificationSettingsByUserId\n\nManage the employer user notifications and `notificationSet`.\n\n__Note:__ Currently the `notificationSet` doesnt do anything in regard to which notifications are enabled or disabled.  It only functions as a guide to the GUI to visualize and save the notifications linked to the `notificationSet`\n\nOnly the changes supplied are processed existing records not supplied in the request body will be left unchanged.  e.g. If three notifications are enabled for the user and a patch is performed with in the body one new notification with the `isEnabled` = true. The result will be that the user has 4 enabled notifications.\n',
        operationId: 'PatchEmployerUserNotificationSettingsByUserId',
      },
    },
  )
  .get('/providers/employers/workflows/:workflowId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetWorkflowByWorkflowIdParams,
    headers: ProvidersModel.GetWorkflowByWorkflowIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetWorkflowByWorkflowIdResponse400,
      401: ProvidersModel.GetWorkflowByWorkflowIdResponse401,
      403: ProvidersModel.GetWorkflowByWorkflowIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Workflows'],
      summary: 'Details of a workflow',
      description: '__Activity name:__ GetWorkflowByWorkflowId\n\nGet the details of a workflow \n',
      operationId: 'GetWorkflowByWorkflowId',
    },
  })
  .put('/providers/employers/workflows/:workflowId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PutWorkflowByWorkflowIdParams,
    headers: ProvidersModel.PutWorkflowByWorkflowIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.PutWorkflowByWorkflowIdResponse400,
      401: ProvidersModel.PutWorkflowByWorkflowIdResponse401,
      403: ProvidersModel.PutWorkflowByWorkflowIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Workflows'],
      summary: 'Change the workflow',
      description:
        "__Activity name:__ PutWorkflowByWorkflowId\n  \n\nAllows the user to change certain asspects of the workflow\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n",
      operationId: 'PutWorkflowByWorkflowId',
    },
  })
  .post('/providers/employers/workflows/:workflowId/transition', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.TransitionWorkflowByWorkflowIdParams,
    headers: ProvidersModel.TransitionWorkflowByWorkflowIdHeaders,
    response: {
      202: ProvidersModel.TransitionWorkflowByWorkflowIdResponse202,
      400: ProvidersModel.TransitionWorkflowByWorkflowIdResponse400,
      401: ProvidersModel.TransitionWorkflowByWorkflowIdResponse401,
      403: ProvidersModel.TransitionWorkflowByWorkflowIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Workflows'],
      summary: 'Allows the user to transition the workflow.',
      description:
        '__Activity name:__ TransitionWorkflowByWorkflowId\n  \n\nAllows the user to transition the workflow to a different state. \nUse the workflows endpoint and then the `allowedTransitions` element to determine what to submit to this endpoint.',
      operationId: 'TransitionWorkflowByWorkflowId',
    },
  })
  .get(
    '/providers/employers/workflowtriggermappings/:workflowTriggerMappingId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetWorkflowTriggerMappingByWorkflowTriggerMappingIdParams,
      headers: ProvidersModel.GetWorkflowTriggerMappingByWorkflowTriggerMappingIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetWorkflowTriggerMappingByWorkflowTriggerMappingIdResponse400,
        401: ProvidersModel.GetWorkflowTriggerMappingByWorkflowTriggerMappingIdResponse401,
        403: ProvidersModel.GetWorkflowTriggerMappingByWorkflowTriggerMappingIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Workflow trigger mapping'],
        summary: 'Details of a workflow trigger mapping record',
        description:
          '__Activity name:__ GetWorkflowTriggerMappingByWorkflowTriggerMappingId\n\nGet the details of a workflow trigger mapping\n',
        operationId: 'GetWorkflowTriggerMappingByWorkflowTriggerMappingId',
      },
    },
  )
  .put(
    '/providers/employers/workflowtriggermappings/:workflowTriggerMappingId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutWorkflowTriggerByWorkflowTriggerIdParams,
      headers: ProvidersModel.PutWorkflowTriggerByWorkflowTriggerIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutWorkflowTriggerByWorkflowTriggerIdResponse400,
        401: ProvidersModel.PutWorkflowTriggerByWorkflowTriggerIdResponse401,
        403: ProvidersModel.PutWorkflowTriggerByWorkflowTriggerIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutWorkflowTriggerByWorkflowTriggerIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Workflow trigger mapping'],
        summary: 'Edit the details of a workflow trigger mapping record',
        description:
          "__Activity name:__ PutWorkflowTriggerMappingByWorkflowTriggerMappingId\n\nEdit the details for a workflow trigger mapping record\n\nPossible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL.\n",
        operationId: 'PutWorkflowTriggerByWorkflowTriggerId',
      },
    },
  )
  .delete(
    '/providers/employers/workflowtriggermappings/:workflowTriggerMappingId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteFiscalPropertiesByworkflowTriggerIdParams,
      headers: ProvidersModel.DeleteFiscalPropertiesByworkflowTriggerIdHeaders,
      response: {
        200: ProvidersModel.DeleteFiscalPropertiesByworkflowTriggerIdResponse200,
        400: ProvidersModel.DeleteFiscalPropertiesByworkflowTriggerIdResponse400,
        401: ProvidersModel.DeleteFiscalPropertiesByworkflowTriggerIdResponse401,
        403: ProvidersModel.DeleteFiscalPropertiesByworkflowTriggerIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Workflow trigger mapping'],
        summary: 'Delete a specific workflow trigger mapping record',
        description:
          '__Activity name:__ DeleteWorkflowTriggerMappingByWorkflowTriggerMappingId\n\nDelete a workflow trigger mapping record for the employer\n',
        operationId: 'DeleteFiscalPropertiesByworkflowTriggerId',
      },
    },
  )
  .get('/providers/employers/:employerId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetEmployerByEmployerIdParams,
    headers: ProvidersModel.GetEmployerByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetEmployerByEmployerIdResponse400,
      401: ProvidersModel.GetEmployerByEmployerIdResponse401,
      403: ProvidersModel.GetEmployerByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employer'],
      summary: 'Details of an employer',
      description:
        '__Activity name :__ GetEmployerByEmployerId\n\nGet the details of a single employers\n',
      operationId: 'GetEmployerByEmployerId',
    },
  })
  .put('/providers/employers/:employerId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PutEmployerByEmployerIdParams,
    headers: ProvidersModel.PutEmployerByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.PutEmployerByEmployerIdResponse400,
      401: ProvidersModel.PutEmployerByEmployerIdResponse401,
      403: ProvidersModel.PutEmployerByEmployerIdResponse403,
      404: t.Void(),
      409: ProvidersModel.PutEmployerByEmployerIdResponse409,
      500: t.Void(),
    },
    detail: {
      tags: ['Employer'],
      summary: 'Edit the details of an employer',
      description:
        "__Activity name:__ PutEmployerByEmployerId\n\nEdit the details of an employer\n\nPossible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the PUT URL.\n",
      operationId: 'PutEmployerByEmployerId',
    },
  })
  .get(
    '/providers/employers/:employerId/actualorganizationalentities',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetActualOrganizationalEntitiesByEmployerIdParams,
      query: ProvidersModel.GetActualOrganizationalEntitiesByEmployerIdQuery,
      headers: ProvidersModel.GetActualOrganizationalEntitiesByEmployerIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetActualOrganizationalEntitiesByEmployerIdResponse400,
        401: ProvidersModel.GetActualOrganizationalEntitiesByEmployerIdResponse401,
        403: ProvidersModel.GetActualOrganizationalEntitiesByEmployerIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Actuals'],
        summary: 'List of actual organizational entities for an employer',
        description:
          '__Activity name:__ GetActualOrganizationalEntitiesByEmployerId\n    \n\nGet the list of actual organizational entities for an employer\n',
        operationId: 'GetActualOrganizationalEntitiesByEmployerId',
      },
    },
  )
  .get('/providers/employers/:employerId/actualwages', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetActualWagesByEmployerIdParams,
    query: ProvidersModel.GetActualWagesByEmployerIdQuery,
    headers: ProvidersModel.GetActualWagesByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetActualWagesByEmployerIdResponse400,
      401: ProvidersModel.GetActualWagesByEmployerIdResponse401,
      403: ProvidersModel.GetActualWagesByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Actuals'],
      summary: 'List of actual wages for an employer',
      description:
        '__Activity name:__ GetActualWagesByEmployerId\n    \n\nGet the list of actual wages for an employer\n',
      operationId: 'GetActualWagesByEmployerId',
    },
  })
  .get('/providers/employers/:employerId/actualworkinghours', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetActualWorkingHoursByEmployerIdParams,
    query: ProvidersModel.GetActualWorkingHoursByEmployerIdQuery,
    headers: ProvidersModel.GetActualWorkingHoursByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetActualWorkingHoursByEmployerIdResponse400,
      401: ProvidersModel.GetActualWorkingHoursByEmployerIdResponse401,
      403: ProvidersModel.GetActualWorkingHoursByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Actuals'],
      summary: 'List of actual working hours for an employer',
      description:
        '__Activity name:__ GetActualWorkingHoursByEmployerId\n    \n\nGet the list of actual working hours for an employer\n',
      operationId: 'GetActualWorkingHoursByEmployerId',
    },
  })
  .get('/providers/employers/:employerId/administrations', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetAdministrationsByEmployerIdParams,
    query: ProvidersModel.GetAdministrationsByEmployerIdQuery,
    headers: ProvidersModel.GetAdministrationsByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetAdministrationsByEmployerIdResponse400,
      401: ProvidersModel.GetAdministrationsByEmployerIdResponse401,
      403: ProvidersModel.GetAdministrationsByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Administration'],
      summary: 'List of administrations for an employer',
      description:
        '__Activity name :__ GetAdministrationsByEmployerId\n\nGet a list of all administrations (both payroll and non-payroll) for an employer. This endpoint only returns properties that are shared between payroll and non-payroll administrations. For more detailed properties, use the respective endpoints for payroll and non-payroll administrations.\n',
      operationId: 'GetAdministrationsByEmployerId',
    },
  })
  .get('/providers/employers/:employerId/announcements', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetAnnouncementsByEmployerIdParams,
    query: ProvidersModel.GetAnnouncementsByEmployerIdQuery,
    headers: ProvidersModel.GetAnnouncementsByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetAnnouncementsByEmployerIdResponse400,
      401: ProvidersModel.GetAnnouncementsByEmployerIdResponse401,
      403: ProvidersModel.GetAnnouncementsByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Announcement'],
      summary: 'Get a list of announcements for an employer.',
      description:
        '__Activity name :__ GetAnnouncementsByEmployerId\n\nGet a list of announcements for an employer. The list contains a isRead parameter.\n',
      operationId: 'GetAnnouncementsByEmployerId',
    },
  })
  .get('/providers/employers/:employerId/applications', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetAvailableApplicationsByEmployerIdParams,
    headers: ProvidersModel.GetAvailableApplicationsByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetAvailableApplicationsByEmployerIdResponse400,
      401: ProvidersModel.GetAvailableApplicationsByEmployerIdResponse401,
      403: ProvidersModel.GetAvailableApplicationsByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Application'],
      summary: 'List of all the applications available to the employer',
      description:
        '__Activity name:__ GetAvailableApplicationsByEmployerId\n    \n\nList of all the applications available to the employer.\n',
      operationId: 'GetAvailableApplicationsByEmployerId',
    },
  })
  .get(
    '/providers/employers/:employerId/applications/:applicationId/users',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetLinkedUsersByEmployerIdAndApplicationIdParams,
      headers: ProvidersModel.GetLinkedUsersByEmployerIdAndApplicationIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetLinkedUsersByEmployerIdAndApplicationIdResponse400,
        401: ProvidersModel.GetLinkedUsersByEmployerIdAndApplicationIdResponse401,
        403: ProvidersModel.GetLinkedUsersByEmployerIdAndApplicationIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Application'],
        summary: 'List of all the users linking the applications and the employer',
        description:
          '__Activity name:__ GetLinkedUsersByEmployerIdAndApplicationId\n    \n\nList of all users that are configred to have both access to the employer and have an connection with the application.\n',
        operationId: 'GetLinkedUsersByEmployerIdAndApplicationId',
      },
    },
  )
  .get('/providers/employers/:employerId/assessments', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetAssessmentsByEmployerIdParams,
    query: ProvidersModel.GetAssessmentsByEmployerIdQuery,
    headers: ProvidersModel.GetAssessmentsByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetAssessmentsByEmployerIdResponse400,
      401: ProvidersModel.GetAssessmentsByEmployerIdResponse401,
      403: ProvidersModel.GetAssessmentsByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Assessment'],
      summary: 'List of assessments',
      description:
        '__Activity name :__ GetAssessmentsByEmployerId\n\n\nRetrieve a list of assessments.\n',
      operationId: 'GetAssessmentsByEmployerId',
    },
  })
  .get('/providers/employers/:employerId/assignedworkflows', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetAssignedWorkflowsByEmployerIdParams,
    query: ProvidersModel.GetAssignedWorkflowsByEmployerIdQuery,
    headers: ProvidersModel.GetAssignedWorkflowsByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetAssignedWorkflowsByEmployerIdResponse400,
      401: ProvidersModel.GetAssignedWorkflowsByEmployerIdResponse401,
      403: ProvidersModel.GetAssignedWorkflowsByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Workflows'],
      summary: 'Workflows assigned to the user',
      description:
        '__Activity name:__ GetAssignedWorkflowsByEmployerId\n    \n\nGet the list workflows that are assigned to the user or the role of the user.\n',
      operationId: 'GetAssignedWorkflowsByEmployerId',
    },
  })
  .get(
    '/providers/employers/:employerId/auditTrail/EmployeeData',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetEmployeeDataAuditTrailByEmployerIdParams,
      query: ProvidersModel.GetEmployeeDataAuditTrailByEmployerIdQuery,
      headers: ProvidersModel.GetEmployeeDataAuditTrailByEmployerIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetEmployeeDataAuditTrailByEmployerIdResponse400,
        401: ProvidersModel.GetEmployeeDataAuditTrailByEmployerIdResponse401,
        403: ProvidersModel.GetEmployeeDataAuditTrailByEmployerIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Audit trail'],
        summary: 'Get the employee data audit trail',
        description:
          '__Activity name :__ GetEmployeeDataAuditTrailByEmployerId\n\nGet the mutations for the all the tables linked to the employee (this includes employment and underlying entities).\n',
        operationId: 'GetEmployeeDataAuditTrailByEmployerId',
      },
    },
  )
  .get('/providers/employers/:employerId/authorizations', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetAuthorizationsByEmployerIdParams,
    headers: ProvidersModel.GetAuthorizationsByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetAuthorizationsByEmployerIdResponse400,
      401: ProvidersModel.GetAuthorizationsByEmployerIdResponse401,
      403: ProvidersModel.GetAuthorizationsByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Authorizations'],
      summary: 'List of authorized activities with regard to the employer',
      description:
        '__Activity name :__ GetAuthorizationsByEmployerId\n\nGet the array of activities the user is authenticated for with regard to the specified employer\n',
      operationId: 'GetAuthorizationsByEmployerId',
    },
  })
  .get('/providers/employers/:employerId/benefitinkindtypes', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetBenefitInKindTypesByEmployerIdParams,
    query: ProvidersModel.GetBenefitInKindTypesByEmployerIdQuery,
    headers: ProvidersModel.GetBenefitInKindTypesByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetBenefitInKindTypesByEmployerIdResponse400,
      401: ProvidersModel.GetBenefitInKindTypesByEmployerIdResponse401,
      403: ProvidersModel.GetBenefitInKindTypesByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Benefit in kind type'],
      summary: 'List benefit in kind types for an employer',
      description:
        '__Activity name :__ GetBenefitInKindTypesByEmployerId\n\nGet a list of the benefit in kind types for an employer.\n\n__Note:__ The benefit in kind types defined at the employer level can be used as value for the field typeOfBenefitInKind in the BenefitInKind resource at the employment level.\n',
      operationId: 'GetBenefitInKindTypesByEmployerId',
    },
  })
  .post('/providers/employers/:employerId/benefitinkindtypes', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PostBenefitInKindTypeByEmployerIdParams,
    headers: ProvidersModel.PostBenefitInKindTypeByEmployerIdHeaders,
    response: {
      201: t.Void(),
      400: ProvidersModel.PostBenefitInKindTypeByEmployerIdResponse400,
      401: ProvidersModel.PostBenefitInKindTypeByEmployerIdResponse401,
      403: ProvidersModel.PostBenefitInKindTypeByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Benefit in kind type'],
      summary: 'Add an benefit in kind type for an employer',
      description: '__Activity name :__ PostBenefitInKindTypeByEmployerId\n',
      operationId: 'PostBenefitInKindTypeByEmployerId',
    },
  })
  .get('/providers/employers/:employerId/billableitems', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetBillableItemsByEmployerIdParams,
    query: ProvidersModel.GetBillableItemsByEmployerIdQuery,
    headers: ProvidersModel.GetBillableItemsByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetBillableItemsByEmployerIdResponse400,
      401: ProvidersModel.GetBillableItemsByEmployerIdResponse401,
      403: ProvidersModel.GetBillableItemsByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Billable item'],
      summary: 'List of billable items',
      description:
        '__Activity name :__ GetBillableItemsByEmployerId\n\nGet a list of all billable items for the employer. \n',
      operationId: 'GetBillableItemsByEmployerId',
    },
  })
  .get('/providers/employers/:employerId/conceptemployees', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetConceptEmployeesByEmployerIdParams,
    query: ProvidersModel.GetConceptEmployeesByEmployerIdQuery,
    headers: ProvidersModel.GetConceptEmployeesByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetConceptEmployeesByEmployerIdResponse400,
      401: ProvidersModel.GetConceptEmployeesByEmployerIdResponse401,
      403: ProvidersModel.GetConceptEmployeesByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Concept employee'],
      summary: 'List of concept employee for an employer',
      description:
        '__Activity name :__ GetConceptEmployeesByEmployerId\n\nGet a list of all concept employee for the given employer. Concept employee can be used as a template/prefill when creating a new employee/employment.  <br/> This function may also be used in case one does not have all the required fields to create a new employee/employment. The validations are disabled for a concept employee allowing one to create a concept employee filling only a subset of available fields, then later "promoting" the Concept employee in loket.nl to employee/employment. \n',
      operationId: 'GetConceptEmployeesByEmployerId',
    },
  })
  .post('/providers/employers/:employerId/conceptemployees', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PostConceptEmployeeByEmployerIdParams,
    headers: ProvidersModel.PostConceptEmployeeByEmployerIdHeaders,
    response: {
      201: t.Void(),
      400: ProvidersModel.PostConceptEmployeeByEmployerIdResponse400,
      401: ProvidersModel.PostConceptEmployeeByEmployerIdResponse401,
      403: ProvidersModel.PostConceptEmployeeByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Concept employee'],
      summary: 'Create a concept employee for an employer',
      description:
        '__Activity name :__ PostConceptEmployeeByEmployerId\n\nCreate a concept employee for an employer\n\n* Possible options (metadata) for generic fields of the type "metadata" can be acquired (GET) by adding `/metadata` to the URL.\n* Possible options dependent on a specific payrollAdministration can be acquired via `../providers/employers/conceptemployees/metadata/payrolladministration/{payrollAdministrationId}`.\n* Possible options for payGrade can be acquired via `../providers/employers/conceptemployees/metadata/payrolladministration/{payrollAdministrationId}/payscale/{payScaleKey}`.\nA `payGrade` has time based values dictating the wage for a given period. These values can be acquired by performing another metadata request to GET `../providers/employers/conceptemployees/metadata/payrolladministration/{payrollAdministrationId}/payscale/{payScaleKey}/paygrade/{payGradeKey}`. This endpoint has the optional parameter "date" that may be used to specifying a measure date.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults` to the POST URL. \n\n        \nDefault values that are dependent on the selected payroll administration can be acquired by adding `/providers/employers/conceptemployees/defaults/payrolladministration/{payrollAdministrationId}` to the POST URL.\n\n__NonPayrollAdministrations__ For nonPayrollAdministrations the equivalent MetaData-endpoints are also available as described above. However NO specific defaults endpoint is available for the nonPayrollAdministration.\n',
      operationId: 'PostConceptEmployeeByEmployerId',
    },
  })
  .get(
    '/providers/employers/:employerId/conceptemployees/selfservice',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetConceptEmployeeSelfServiceByEmployerIdParams,
      query: ProvidersModel.GetConceptEmployeeSelfServiceByEmployerIdQuery,
      headers: ProvidersModel.GetConceptEmployeeSelfServiceByEmployerIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetConceptEmployeeSelfServiceByEmployerIdResponse400,
        401: ProvidersModel.GetConceptEmployeeSelfServiceByEmployerIdResponse401,
        403: ProvidersModel.GetConceptEmployeeSelfServiceByEmployerIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Concept employee self service'],
        summary: "List of Concept employee's and their ESS (WNL) status",
        description:
          "__Activity name :__ GetConceptEmployeeSelfServiceByEmployerId\n\nGet a list of all the Concept employee's and their status regarding to ESS (werknemer.loket).\n",
        operationId: 'GetConceptEmployeeSelfServiceByEmployerId',
      },
    },
  )
  .get('/providers/employers/:employerId/contractcodes', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetContractCodesByEmployerIdParams,
    query: ProvidersModel.GetContractCodesByEmployerIdQuery,
    headers: ProvidersModel.GetContractCodesByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetContractCodesByEmployerIdResponse400,
      401: ProvidersModel.GetContractCodesByEmployerIdResponse401,
      403: ProvidersModel.GetContractCodesByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Contract code'],
      summary: 'List contract codes for an employer',
      description:
        '__Activity name :__ GetContractCodesByEmployerId\n\n\nGet a list of the contract codes for an employer.\n\n__Note:__ The contract codes defined at the employer level can be used as value for the field contractCode in the WorkingHours and ConceptEmployee resource.\n',
      operationId: 'GetContractCodesByEmployerId',
    },
  })
  .post('/providers/employers/:employerId/contractcodes', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PostContractCodeByEmployerIdParams,
    headers: ProvidersModel.PostContractCodeByEmployerIdHeaders,
    response: {
      201: t.Void(),
      400: ProvidersModel.PostContractCodeByEmployerIdResponse400,
      401: ProvidersModel.PostContractCodeByEmployerIdResponse401,
      403: ProvidersModel.PostContractCodeByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Contract code'],
      summary: 'Add a contract code for an employer',
      description: '__Activity name :__ PostContractCodeByEmployerId\n',
      operationId: 'PostContractCodeByEmployerId',
    },
  })
  .get('/providers/employers/:employerId/customfields', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetCustomFieldsByEmployerIdParams,
    query: ProvidersModel.GetCustomFieldsByEmployerIdQuery,
    headers: ProvidersModel.GetCustomFieldsByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetCustomFieldsByEmployerIdResponse400,
      401: ProvidersModel.GetCustomFieldsByEmployerIdResponse401,
      403: ProvidersModel.GetCustomFieldsByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Custom field'],
      summary: 'List custom fields for an employer',
      description:
        '__Activity name :__ GetCustomFieldsByEmployerId\n\nGet a list of the custom fields for an employer.\n\n__Note:__ The custom fields defined at the employer level can be used at the employee and employment level.\n',
      operationId: 'GetCustomFieldsByEmployerId',
    },
  })
  .post('/providers/employers/:employerId/customfields', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PostCustomFieldByEmployerIdParams,
    headers: ProvidersModel.PostCustomFieldByEmployerIdHeaders,
    response: {
      201: t.Void(),
      400: ProvidersModel.PostCustomFieldByEmployerIdResponse400,
      401: ProvidersModel.PostCustomFieldByEmployerIdResponse401,
      403: ProvidersModel.PostCustomFieldByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Custom field'],
      summary: 'Add a custom field for an employer',
      description: '__Activity name :__ PostCustomFieldByEmployerId\n',
      operationId: 'PostCustomFieldByEmployerId',
    },
  })
  .get('/providers/employers/:employerId/customholidays', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetCustomHolidaysByEmployerIdParams,
    query: ProvidersModel.GetCustomHolidaysByEmployerIdQuery,
    headers: ProvidersModel.GetCustomHolidaysByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetCustomHolidaysByEmployerIdResponse400,
      401: ProvidersModel.GetCustomHolidaysByEmployerIdResponse401,
      403: ProvidersModel.GetCustomHolidaysByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Custom holiday'],
      summary: 'List custom holidays for an employer',
      description:
        '__Activity name :__ GetCustomHolidaysByEmployerId\n\nGet a list of the custom holidays for an employer.\n\n__Note:__ The custom holidays defined at the employer level can be used at the employee and employment level.\n',
      operationId: 'GetCustomHolidaysByEmployerId',
    },
  })
  .post('/providers/employers/:employerId/customholidays', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PostCustomHolidayByEmployerIdParams,
    headers: ProvidersModel.PostCustomHolidayByEmployerIdHeaders,
    response: {
      201: t.Void(),
      400: ProvidersModel.PostCustomHolidayByEmployerIdResponse400,
      401: ProvidersModel.PostCustomHolidayByEmployerIdResponse401,
      403: ProvidersModel.PostCustomHolidayByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Custom holiday'],
      summary: 'Add a custom holiday for an employer',
      description: '__Activity name :__ PostCustomHolidayByEmployerId\n',
      operationId: 'PostCustomHolidayByEmployerId',
    },
  })
  .get('/providers/employers/:employerId/dashboard', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetEmployerDashboardByEmployerIdParams,
    headers: ProvidersModel.GetEmployerDashboardByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetEmployerDashboardByEmployerIdResponse400,
      401: ProvidersModel.GetEmployerDashboardByEmployerIdResponse401,
      403: ProvidersModel.GetEmployerDashboardByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employer dashboard'],
      summary: 'Dashboard of an employer',
      description:
        '__Activity name :__ GetEmployerDashboardByEmployerId\n\nGet the url for the Qlik dashboard for this employer.\nPlease note: the Qlik dashboard is only accessible for users with an assigned Qlik dashboard licenses.\n',
      operationId: 'GetEmployerDashboardByEmployerId',
    },
  })
  .get('/providers/employers/:employerId/dashboardLicenses', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetDashboardLicensesByEmployerIdParams,
    query: ProvidersModel.GetDashboardLicensesByEmployerIdQuery,
    headers: ProvidersModel.GetDashboardLicensesByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetDashboardLicensesByEmployerIdResponse400,
      401: ProvidersModel.GetDashboardLicensesByEmployerIdResponse401,
      403: ProvidersModel.GetDashboardLicensesByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Dashboard licenses'],
      summary: 'Get the list dashboard licenses',
      description:
        '__Activity name :__ GetDashboardLicensesByEmployerId\n\n\n Get the list dashboard licenses\n',
      operationId: 'GetDashboardLicensesByEmployerId',
    },
  })
  .put('/providers/employers/:employerId/dashboardLicenses', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PutDashboardLicensesByEmployerIdParams,
    headers: ProvidersModel.PutDashboardLicensesByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.PutDashboardLicensesByEmployerIdResponse400,
      401: ProvidersModel.PutDashboardLicensesByEmployerIdResponse401,
      403: ProvidersModel.PutDashboardLicensesByEmployerIdResponse403,
      404: t.Void(),
      409: ProvidersModel.PutDashboardLicensesByEmployerIdResponse409,
      500: t.Void(),
    },
    detail: {
      tags: ['Dashboard licenses'],
      summary: 'Edit the dashboard license',
      description:
        '__Activity name:__ PutDashboardLicensesByEmployerId\n\nEdit the dashboard licenses\n\n__Metadata :__ There is no metadata endpoint for this resource.\n',
      operationId: 'PutDashboardLicensesByEmployerId',
    },
  })
  .get('/providers/employers/:employerId/datanewbusinesstoken', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetDataNewBusinessTokenByEmployerIdParams,
    headers: ProvidersModel.GetDataNewBusinessTokenByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetDataNewBusinessTokenByEmployerIdResponse400,
      401: ProvidersModel.GetDataNewBusinessTokenByEmployerIdResponse401,
      403: ProvidersModel.GetDataNewBusinessTokenByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Data New Business'],
      summary: 'Get Data New Business token for an employer',
      description:
        '__Activity name :__ GetDataNewBusinessTokenByEmployerId\n\nGet a token for calling the Data New Business (DNB) API.  DNB is a part of Van Spaendonck and with its API, DNB provides users data-based insights such as the salary checker. \n',
      operationId: 'GetDataNewBusinessTokenByEmployerId',
    },
  })
  .get('/providers/employers/:employerId/departments', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetDepartmentsByEmployerIdParams,
    query: ProvidersModel.GetDepartmentsByEmployerIdQuery,
    headers: ProvidersModel.GetDepartmentsByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetDepartmentsByEmployerIdResponse400,
      401: ProvidersModel.GetDepartmentsByEmployerIdResponse401,
      403: ProvidersModel.GetDepartmentsByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Departments'],
      summary: 'List of departments',
      description:
        '__Activity name :__ GetDepartmentsByEmployerId\n\nGet a list of all departments for the employer. This is the point where the departments available for use at employment level (organizational entity) are managed.\n',
      operationId: 'GetDepartmentsByEmployerId',
    },
  })
  .post('/providers/employers/:employerId/departments', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PostDepartmentByEmployerIdParams,
    headers: ProvidersModel.PostDepartmentByEmployerIdHeaders,
    response: {
      201: t.Void(),
      400: ProvidersModel.PostDepartmentByEmployerIdResponse400,
      401: ProvidersModel.PostDepartmentByEmployerIdResponse401,
      403: ProvidersModel.PostDepartmentByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Departments'],
      summary: 'Create a department for an employer',
      description:
        "__Activity name:__ PostDepartmentByEmployerId\n    \n\nCreate a department for an employer\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults:__ No default values\n",
      operationId: 'PostDepartmentByEmployerId',
    },
  })
  .get('/providers/employers/:employerId/documents', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetDocumentsByEmployerIdParams,
    query: ProvidersModel.GetDocumentsByEmployerIdQuery,
    headers: ProvidersModel.GetDocumentsByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetDocumentsByEmployerIdResponse400,
      401: ProvidersModel.GetDocumentsByEmployerIdResponse401,
      403: ProvidersModel.GetDocumentsByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employer dossier'],
      summary: 'Get a list of employer dossier documents',
      description:
        '__Activity name :__ GetDocumentsByEmployerId\n\nGet a list of documents within the employer dossier (werkgeverdossier). Via Qwoater.\n',
      operationId: 'GetDocumentsByEmployerId',
    },
  })
  .post('/providers/employers/:employerId/documents', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PostDocumentByEmployerIdParams,
    headers: ProvidersModel.PostDocumentByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.PostDocumentByEmployerIdResponse400,
      401: ProvidersModel.PostDocumentByEmployerIdResponse401,
      403: ProvidersModel.PostDocumentByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employer dossier'],
      summary: 'Upload a document to the employer dossier',
      description:
        "__Activity name :__ PostDocumentByEmployerId\n\n__Metadata:__ Possible options for fields of the type 'metadata' can be acquired(GET)by adding `/metadata` to the POST URL.\n\nUpload a document within the employer dossier (werkgeverdossier). Via Qwoater.\n",
      operationId: 'PostDocumentByEmployerId',
    },
  })
  .get(
    '/providers/employers/:employerId/documents/authorizations',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetDossierAuthorizationsByEmployerIdParams,
      query: ProvidersModel.GetDossierAuthorizationsByEmployerIdQuery,
      headers: ProvidersModel.GetDossierAuthorizationsByEmployerIdHeaders,
      response: {
        200: t.Void(),
        400: t.Void(),
        401: ProvidersModel.GetDossierAuthorizationsByEmployerIdResponse401,
        403: ProvidersModel.GetDossierAuthorizationsByEmployerIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Document Management'],
        summary: 'List of authorizations',
        description:
          '__Activity name :__ GetDossierAuthorizationsByEmployerId\n\nGet the authorizations per role and per category. Via Qwoater.\n',
        operationId: 'GetDossierAuthorizationsByEmployerId',
      },
    },
  )
  .put(
    '/providers/employers/:employerId/documents/authorizations',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutDossierAuthorizationsByEmployerIdParams,
      headers: ProvidersModel.PutDossierAuthorizationsByEmployerIdHeaders,
      body: ProvidersModel.PutDossierAuthorizationsByEmployerIdBody,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutDossierAuthorizationsByEmployerIdResponse400,
        401: ProvidersModel.PutDossierAuthorizationsByEmployerIdResponse401,
        403: ProvidersModel.PutDossierAuthorizationsByEmployerIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutDossierAuthorizationsByEmployerIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Document Management'],
        summary: 'Edit the authorization matrix',
        description:
          '__Activity name:__ PutDossierAuthorizationsByEmployerId\n\nEdit the authorizations. Categories not included in de request will be set to inaccessible for all roles.\n',
        operationId: 'PutDossierAuthorizationsByEmployerId',
      },
    },
  )
  .delete(
    '/providers/employers/:employerId/documents/completedossier',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteCompleteDossierByEmployerIdParams,
      headers: ProvidersModel.DeleteCompleteDossierByEmployerIdHeaders,
      response: {
        200: ProvidersModel.DeleteCompleteDossierByEmployerIdResponse200,
        400: ProvidersModel.DeleteCompleteDossierByEmployerIdResponse400,
        401: ProvidersModel.DeleteCompleteDossierByEmployerIdResponse401,
        403: ProvidersModel.DeleteCompleteDossierByEmployerIdResponse403,
        404: t.Void(),
        409: ProvidersModel.DeleteCompleteDossierByEmployerIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Document Management'],
        summary: 'Delete complete dossier',
        description:
          '__Activity name:__ DeleteCompleteDossierByEmployerId\n\nDelete all documents in the dossier of an employer and the underlying employments\n',
        operationId: 'DeleteCompleteDossierByEmployerId',
      },
    },
  )
  .post(
    '/providers/employers/:employerId/documents/completedossier/initiate',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostInitiateCompleteDossierByEmployerIdParams,
      headers: ProvidersModel.PostInitiateCompleteDossierByEmployerIdHeaders,
      response: {
        202: t.Void(),
        400: ProvidersModel.PostInitiateCompleteDossierByEmployerIdResponse400,
        401: ProvidersModel.PostInitiateCompleteDossierByEmployerIdResponse401,
        403: ProvidersModel.PostInitiateCompleteDossierByEmployerIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PostInitiateCompleteDossierByEmployerIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Document Management'],
        summary: 'Generate complete dossier',
        description:
          '__Activity name:__ PostInitiateCompleteDossierByEmployerId\n\nInitiate the proces to generate a zip file containing the complete dossier. (via Qwoater)\n',
        operationId: 'PostInitiateCompleteDossierByEmployerId',
      },
    },
  )
  .get('/providers/employers/:employerId/documents/:documentId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetDocumentByEmployerIdAndDocumentIdParams,
    headers: ProvidersModel.GetDocumentByEmployerIdAndDocumentIdHeaders,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: ProvidersModel.GetDocumentByEmployerIdAndDocumentIdResponse401,
      403: ProvidersModel.GetDocumentByEmployerIdAndDocumentIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employer dossier'],
      summary: 'Download employer dossier document',
      description:
        '__Activity name :__ GetDocumentByEmployerIdAndDocumentId\n\nDownload the file of a given employer dossier entry. Via Qwoater.\n',
      operationId: 'GetDocumentByEmployerIdAndDocumentId',
    },
  })
  .put('/providers/employers/:employerId/documents/:documentId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PutDocumentByEmployerIdAndDocumentIdParams,
    headers: ProvidersModel.PutDocumentByEmployerIdAndDocumentIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.PutDocumentByEmployerIdAndDocumentIdResponse400,
      401: ProvidersModel.PutDocumentByEmployerIdAndDocumentIdResponse401,
      403: ProvidersModel.PutDocumentByEmployerIdAndDocumentIdResponse403,
      404: t.Void(),
      409: ProvidersModel.PutDocumentByEmployerIdAndDocumentIdResponse409,
      500: t.Void(),
    },
    detail: {
      tags: ['Employer dossier'],
      summary: 'Edit the details of an employer dossier document',
      description:
        '__Activity name:__ PutDocumentByEmployerIdAndDocumentId\n\nEdit the details for a document in the employer dossier\n',
      operationId: 'PutDocumentByEmployerIdAndDocumentId',
    },
  })
  .delete('/providers/employers/:employerId/documents/:documentId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.DeleteDocumentByEmployerIdAndDocumentIdParams,
    headers: ProvidersModel.DeleteDocumentByEmployerIdAndDocumentIdHeaders,
    response: {
      200: ProvidersModel.DeleteDocumentByEmployerIdAndDocumentIdResponse200,
      400: ProvidersModel.DeleteDocumentByEmployerIdAndDocumentIdResponse400,
      401: ProvidersModel.DeleteDocumentByEmployerIdAndDocumentIdResponse401,
      403: ProvidersModel.DeleteDocumentByEmployerIdAndDocumentIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employer dossier'],
      summary: 'Delete a document in the employer dossier',
      description:
        '__Activity name:__ DeleteDocumentByEmployerIdAndDocumentId\n\nDelete a document in the employer dossier\n',
      operationId: 'DeleteDocumentByEmployerIdAndDocumentId',
    },
  })
  .get(
    '/providers/employers/:employerId/documents/:documentId/audittrail',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetAuditTrailByEmployerIdAndDocumentIdParams,
      query: ProvidersModel.GetAuditTrailByEmployerIdAndDocumentIdQuery,
      headers: ProvidersModel.GetAuditTrailByEmployerIdAndDocumentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetAuditTrailByEmployerIdAndDocumentIdResponse400,
        401: ProvidersModel.GetAuditTrailByEmployerIdAndDocumentIdResponse401,
        403: ProvidersModel.GetAuditTrailByEmployerIdAndDocumentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Employer dossier'],
        summary: 'Get audittrail for the document in the employer dossier',
        description:
          '__Activity name :__ GetAuditTrailByEmployerIdAndDocumentId\n\nGet audittrail for the document in the employer dossier.\n',
        operationId: 'GetAuditTrailByEmployerIdAndDocumentId',
      },
    },
  )
  .get('/providers/employers/:employerId/documenttemplates', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetDocumentTemplatesByEmployerIdParams,
    query: ProvidersModel.GetDocumentTemplatesByEmployerIdQuery,
    headers: ProvidersModel.GetDocumentTemplatesByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetDocumentTemplatesByEmployerIdResponse400,
      401: ProvidersModel.GetDocumentTemplatesByEmployerIdResponse401,
      403: ProvidersModel.GetDocumentTemplatesByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Document template'],
      summary: 'Get a list of document templates',
      description:
        "__Activity name :__ GetDocumentTemplatesByEmployerId\n\nGet a list of document templates within the employer dossier (werkgeverdossier). Via Qwoater. Note that the 'category' field contains the category of the template.\n",
      operationId: 'GetDocumentTemplatesByEmployerId',
    },
  })
  .post('/providers/employers/:employerId/documenttemplates', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PostDocumentTemplateByEmployerIdParams,
    headers: ProvidersModel.PostDocumentTemplateByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.PostDocumentTemplateByEmployerIdResponse400,
      401: ProvidersModel.PostDocumentTemplateByEmployerIdResponse401,
      403: ProvidersModel.PostDocumentTemplateByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Document template'],
      summary: 'Upload a document template to the employer dossier',
      description:
        "__Activity name :__ PostDocumentTemplateByEmployerId\n\n__Metadata:__ Possible options for fields of the type 'metadata' can be acquired(GET)by adding `/metadata` to the POST URL.\n\nUpload a document template within the employer dossier (werkgeverdossier). Via Qwoater.\n",
      operationId: 'PostDocumentTemplateByEmployerId',
    },
  })
  .get(
    '/providers/employers/:employerId/documenttemplates/:documentId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetDocumentTemplateByEmployerIdAndDocumentIdParams,
      headers: ProvidersModel.GetDocumentTemplateByEmployerIdAndDocumentIdHeaders,
      response: {
        200: t.Void(),
        400: t.Void(),
        401: ProvidersModel.GetDocumentTemplateByEmployerIdAndDocumentIdResponse401,
        403: ProvidersModel.GetDocumentTemplateByEmployerIdAndDocumentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Document template'],
        summary: 'Download template document',
        description:
          '__Activity name :__ GetDocumentTemplateByEmployerIdAndDocumentId\n\nDownload the document template of a given template entry. Via Qwoater.\n',
        operationId: 'GetDocumentTemplateByEmployerIdAndDocumentId',
      },
    },
  )
  .put(
    '/providers/employers/:employerId/documenttemplates/:documentId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutDocumentTemplateByEmployerIdAndDocumentIdParams,
      headers: ProvidersModel.PutDocumentTemplateByEmployerIdAndDocumentIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutDocumentTemplateByEmployerIdAndDocumentIdResponse400,
        401: ProvidersModel.PutDocumentTemplateByEmployerIdAndDocumentIdResponse401,
        403: ProvidersModel.PutDocumentTemplateByEmployerIdAndDocumentIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutDocumentTemplateByEmployerIdAndDocumentIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Document template'],
        summary: 'Edit the details of an document template',
        description:
          '__Activity name:__ PutDocumentTemplateByEmployerIdAndDocumentId\n\nEdit the details for a document template in the employer dossier\n',
        operationId: 'PutDocumentTemplateByEmployerIdAndDocumentId',
      },
    },
  )
  .delete(
    '/providers/employers/:employerId/documenttemplates/:documentId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteDocumentTemplateByEmployerIdAndDocumentIdParams,
      headers: ProvidersModel.DeleteDocumentTemplateByEmployerIdAndDocumentIdHeaders,
      response: {
        200: ProvidersModel.DeleteDocumentTemplateByEmployerIdAndDocumentIdResponse200,
        400: ProvidersModel.DeleteDocumentTemplateByEmployerIdAndDocumentIdResponse400,
        401: ProvidersModel.DeleteDocumentTemplateByEmployerIdAndDocumentIdResponse401,
        403: ProvidersModel.DeleteDocumentTemplateByEmployerIdAndDocumentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Document template'],
        summary: 'Delete a document template in the employer dossier',
        description:
          '__Activity name:__ DeleteDocumentTemplateByEmployerIdAndDocumentId\n\nDelete a document template in the employer dossier\n',
        operationId: 'DeleteDocumentTemplateByEmployerIdAndDocumentId',
      },
    },
  )
  .post(
    '/providers/employers/:employerId/documenttemplates/:documentId/generatedocuments',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostGenerateDocumentsByEmployerIdAndDocumentIdParams,
      headers: ProvidersModel.PostGenerateDocumentsByEmployerIdAndDocumentIdHeaders,
      response: {
        202: t.Void(),
        400: ProvidersModel.PostGenerateDocumentsByEmployerIdAndDocumentIdResponse400,
        401: ProvidersModel.PostGenerateDocumentsByEmployerIdAndDocumentIdResponse401,
        403: ProvidersModel.PostGenerateDocumentsByEmployerIdAndDocumentIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Generate document'],
        summary: 'Generate documents for selected employments',
        description:
          '__Activity name :__ PostGenerateDocumentsByEmployerIdAndDocumentId\n\n__Metadata:__ Available templates can be acquired(GET) at Employer level(/v2/providers/employers/{employerId}/documenttemplates/generatedocument/metadata).\n\nGenerate documents for a selection of employments and store it in the employment dossier. Via Qwoater. (One document is generated and stored for each selected employment)\n',
        operationId: 'PostGenerateDocumentsByEmployerIdAndDocumentId',
      },
    },
  )
  .get(
    '/providers/employers/:employerId/educationfurtherindications',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetEducationFurtherIndicationsByEmployerIdParams,
      query: ProvidersModel.GetEducationFurtherIndicationsByEmployerIdQuery,
      headers: ProvidersModel.GetEducationFurtherIndicationsByEmployerIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetEducationFurtherIndicationsByEmployerIdResponse400,
        401: ProvidersModel.GetEducationFurtherIndicationsByEmployerIdResponse401,
        403: ProvidersModel.GetEducationFurtherIndicationsByEmployerIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Education further indication'],
        summary: 'List education further indications for an employer',
        description:
          '__Activity name :__ GetEducationFurtherIndicationsByEmployerId\n\nGet a list of the education further indications for an employer.\n\n__Note:__ The education further indications defined at the employer level can be used as value for the field furtherIndication in the Education resource at the employee level.\n',
        operationId: 'GetEducationFurtherIndicationsByEmployerId',
      },
    },
  )
  .post(
    '/providers/employers/:employerId/educationfurtherindications',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostEducationFurtherIndicationByEmployerIdParams,
      headers: ProvidersModel.PostEducationFurtherIndicationByEmployerIdHeaders,
      response: {
        201: t.Void(),
        400: ProvidersModel.PostEducationFurtherIndicationByEmployerIdResponse400,
        401: ProvidersModel.PostEducationFurtherIndicationByEmployerIdResponse401,
        403: ProvidersModel.PostEducationFurtherIndicationByEmployerIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Education further indication'],
        summary: 'Add an education further indication for an employer',
        description: '__Activity name :__ PostEducationFurtherIndicationByEmployerId\n',
        operationId: 'PostEducationFurtherIndicationByEmployerId',
      },
    },
  )
  .get('/providers/employers/:employerId/educationtypes', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetEducationTypesByEmployerIdParams,
    query: ProvidersModel.GetEducationTypesByEmployerIdQuery,
    headers: ProvidersModel.GetEducationTypesByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetEducationTypesByEmployerIdResponse400,
      401: ProvidersModel.GetEducationTypesByEmployerIdResponse401,
      403: ProvidersModel.GetEducationTypesByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Education type'],
      summary: 'List education types for an employer',
      description:
        '__Activity name :__ GetEducationTypesByEmployerId\n\nGet a list of the education types for an employer.\n\n__Note:__ The education types defined at the employer level can be used as value for the field typeOfEducation in the Education resource at the employee level.\n',
      operationId: 'GetEducationTypesByEmployerId',
    },
  })
  .post('/providers/employers/:employerId/educationtypes', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PostEducationTypeByEmployerIdParams,
    headers: ProvidersModel.PostEducationTypeByEmployerIdHeaders,
    response: {
      201: t.Void(),
      400: ProvidersModel.PostEducationTypeByEmployerIdResponse400,
      401: ProvidersModel.PostEducationTypeByEmployerIdResponse401,
      403: ProvidersModel.PostEducationTypeByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Education type'],
      summary: 'Add an education type for an employer',
      description: '__Activity name :__ PostEducationTypeByEmployerId\n',
      operationId: 'PostEducationTypeByEmployerId',
    },
  })
  .get('/providers/employers/:employerId/emailidentities', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetEmailIdentitiesByEmployerIdParams,
    query: ProvidersModel.GetEmailIdentitiesByEmployerIdQuery,
    headers: ProvidersModel.GetEmailIdentitiesByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetEmailIdentitiesByEmployerIdResponse400,
      401: ProvidersModel.GetEmailIdentitiesByEmployerIdResponse401,
      403: ProvidersModel.GetEmailIdentitiesByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Email Identities'],
      summary: 'List of EmailIdentities for an employer',
      description:
        '__Activity name:__ GetEmailIdentitiesByEmployerId\n    \n\nGet the list of EmailIdentities for an employer. \n',
      operationId: 'GetEmailIdentitiesByEmployerId',
    },
  })
  .post('/providers/employers/:employerId/emailidentities', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PostEmailIdentityByEmployerIdParams,
    headers: ProvidersModel.PostEmailIdentityByEmployerIdHeaders,
    response: {
      201: t.Void(),
      400: ProvidersModel.PostEmailIdentityByEmployerIdResponse400,
      401: ProvidersModel.PostEmailIdentityByEmployerIdResponse401,
      403: ProvidersModel.PostEmailIdentityByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Email Identities'],
      summary: 'Create an EmailIdentity for an employer',
      description:
        '__Activity name:__ PostEmailIdentityByEmployerId\n    \n\nCreate an EmailIdentity for an employer.\n',
      operationId: 'PostEmailIdentityByEmployerId',
    },
  })
  .post('/providers/employers/:employerId/emailidentities/verify', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PostVerifyEmailIdentityByEmployerIdParams,
    headers: ProvidersModel.PostVerifyEmailIdentityByEmployerIdHeaders,
    response: {
      201: t.Void(),
      400: ProvidersModel.PostVerifyEmailIdentityByEmployerIdResponse400,
      401: ProvidersModel.PostVerifyEmailIdentityByEmployerIdResponse401,
      403: ProvidersModel.PostVerifyEmailIdentityByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Email Identities'],
      summary: 'Verify an EmailIdentity for an employer',
      description:
        '__Activity name:__ PostVerifyEmailIdentityByEmployerId\n    \n\nVerify an EmailIdentity for an employer. The verficationstatus will we saved and used by Loket when sending email. \n',
      operationId: 'PostVerifyEmailIdentityByEmployerId',
    },
  })
  .get('/providers/employers/:employerId/emailtemplates', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetEmailTemplatesByEmployerIdParams,
    query: ProvidersModel.GetEmailTemplatesByEmployerIdQuery,
    headers: ProvidersModel.GetEmailTemplatesByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetEmailTemplatesByEmployerIdResponse400,
      401: ProvidersModel.GetEmailTemplatesByEmployerIdResponse401,
      403: ProvidersModel.GetEmailTemplatesByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Email templates'],
      summary: 'List email templates for an employer',
      description:
        '__Activity name :__ GetEmailTemplatesByEmployerId\n\nGet a list of the email templates for an employer.\n\n__Note:__ Email templates can be defined on employer, provider and loket level. This endpoint returns for each emailtype the email template which is currently in use for the employer.\n',
      operationId: 'GetEmailTemplatesByEmployerId',
    },
  })
  .get(
    '/providers/employers/:employerId/emailtemplates/:emailTemplateId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetEmailTemplateByEmployerIdAndEmailTemplateIdParams,
      query: ProvidersModel.GetEmailTemplateByEmployerIdAndEmailTemplateIdQuery,
      headers: ProvidersModel.GetEmailTemplateByEmployerIdAndEmailTemplateIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetEmailTemplateByEmployerIdAndEmailTemplateIdResponse400,
        401: ProvidersModel.GetEmailTemplateByEmployerIdAndEmailTemplateIdResponse401,
        403: ProvidersModel.GetEmailTemplateByEmployerIdAndEmailTemplateIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Email templates'],
        summary: 'Details of an email template',
        description:
          '__Activity name :__ GetEmailTemplateByEmployerIdAndEmailTemplateId\n\nGet the details of an email template. The available email template placeholders can be aquired by adding /metadata to the url.\n',
        operationId: 'GetEmailTemplateByEmployerIdAndEmailTemplateId',
      },
    },
  )
  .put(
    '/providers/employers/:employerId/emailtemplates/:emailTemplateId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutEmailTemplateByEmployerIdAndEmailTemplateIdParams,
      query: ProvidersModel.PutEmailTemplateByEmployerIdAndEmailTemplateIdQuery,
      headers: ProvidersModel.PutEmailTemplateByEmployerIdAndEmailTemplateIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutEmailTemplateByEmployerIdAndEmailTemplateIdResponse400,
        401: ProvidersModel.PutEmailTemplateByEmployerIdAndEmailTemplateIdResponse401,
        403: ProvidersModel.PutEmailTemplateByEmployerIdAndEmailTemplateIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutEmailTemplateByEmployerIdAndEmailTemplateIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Email templates'],
        summary: 'Edit an email template record',
        description:
          '__Activity name :__ PutEmailTemplateByEmployerIdAndEmailTemplateId\n\nEdit the email template. The subject, body and senderEmail can be editted. \n',
        operationId: 'PutEmailTemplateByEmployerIdAndEmailTemplateId',
      },
    },
  )
  .delete(
    '/providers/employers/:employerId/emailtemplates/:emailTemplateId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.DeleteEmailTemplateByEmployerIdAndEmailTemplateIdParams,
      query: ProvidersModel.DeleteEmailTemplateByEmployerIdAndEmailTemplateIdQuery,
      headers: ProvidersModel.DeleteEmailTemplateByEmployerIdAndEmailTemplateIdHeaders,
      response: {
        200: ProvidersModel.DeleteEmailTemplateByEmployerIdAndEmailTemplateIdResponse200,
        400: ProvidersModel.DeleteEmailTemplateByEmployerIdAndEmailTemplateIdResponse400,
        401: ProvidersModel.DeleteEmailTemplateByEmployerIdAndEmailTemplateIdResponse401,
        403: ProvidersModel.DeleteEmailTemplateByEmployerIdAndEmailTemplateIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Email templates'],
        summary: 'Delete an email template record',
        description:
          '__Activity name :__ DeleteEmailTemplateByEmployerIdAndEmailTemplateId\n\nDelete an existing email template record\n',
        operationId: 'DeleteEmailTemplateByEmployerIdAndEmailTemplateId',
      },
    },
  )
  .get('/providers/employers/:employerId/employees', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetEmployeesByEmployerIdParams,
    query: ProvidersModel.GetEmployeesByEmployerIdQuery,
    headers: ProvidersModel.GetEmployeesByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetEmployeesByEmployerIdResponse400,
      401: ProvidersModel.GetEmployeesByEmployerIdResponse401,
      403: ProvidersModel.GetEmployeesByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employee'],
      summary: 'List of employees for an employer',
      description:
        '__Activity name :__ GetEmployeesByEmployerId\n\nGet a list of all employees for the given employer\n',
      operationId: 'GetEmployeesByEmployerId',
    },
  })
  .get(
    '/providers/employers/:employerId/employees/actualpartners',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetActualPartnersByEmployerIdParams,
      query: ProvidersModel.GetActualPartnersByEmployerIdQuery,
      headers: ProvidersModel.GetActualPartnersByEmployerIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetActualPartnersByEmployerIdResponse400,
        401: ProvidersModel.GetActualPartnersByEmployerIdResponse401,
        403: ProvidersModel.GetActualPartnersByEmployerIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Actuals'],
        summary: 'List of Partners for an employer',
        description:
          '__Activity name:__ GetActualPartnersByEmployerId\n    \n\nGet the list of Actual partners for all employees of an employer\n',
        operationId: 'GetActualPartnersByEmployerId',
      },
    },
  )
  .get('/providers/employers/:employerId/employees/children', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetChildrenByEmployerIdParams,
    query: ProvidersModel.GetChildrenByEmployerIdQuery,
    headers: ProvidersModel.GetChildrenByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetChildrenByEmployerIdResponse400,
      401: ProvidersModel.GetChildrenByEmployerIdResponse401,
      403: ProvidersModel.GetChildrenByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Actuals'],
      summary: 'List of Children for an employer',
      description:
        '__Activity name:__ GetChildrenByEmployerId\n    \n\nGet the list of Children for all employees of an employer\n',
      operationId: 'GetChildrenByEmployerId',
    },
  })
  .get('/providers/employers/:employerId/employees/contacts', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetContactsByEmployerIdParams,
    query: ProvidersModel.GetContactsByEmployerIdQuery,
    headers: ProvidersModel.GetContactsByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetContactsByEmployerIdResponse400,
      401: ProvidersModel.GetContactsByEmployerIdResponse401,
      403: ProvidersModel.GetContactsByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Actuals'],
      summary: 'List of Contacts for an employer',
      description:
        '__Activity name:__ GetContactsByEmployerId\n    \n\nGet the list of Contacts for all employees of an employer\n',
      operationId: 'GetContactsByEmployerId',
    },
  })
  .get(
    '/providers/employers/:employerId/employees/employments',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetEmploymentsByEmployerIdParams,
      query: ProvidersModel.GetEmploymentsByEmployerIdQuery,
      headers: ProvidersModel.GetEmploymentsByEmployerIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetEmploymentsByEmployerIdResponse400,
        401: ProvidersModel.GetEmploymentsByEmployerIdResponse401,
        403: ProvidersModel.GetEmploymentsByEmployerIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Employment'],
        summary: 'List of employments for an employer',
        description:
          '__Activity name :__ GetEmploymentsByEmployerId\n\nGet a list of employments for an employer\n\nThis endpoint only returns the employments that meet the filter settings set at the user level. Note that filter settings are set for a user <-> employer <-> client combination.\n',
        operationId: 'GetEmploymentsByEmployerId',
      },
    },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/WageProposals',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetWageProposalsByEmployerIdParams,
      query: ProvidersModel.GetWageProposalsByEmployerIdQuery,
      headers: ProvidersModel.GetWageProposalsByEmployerIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetWageProposalsByEmployerIdResponse400,
        401: ProvidersModel.GetWageProposalsByEmployerIdResponse401,
        403: ProvidersModel.GetWageProposalsByEmployerIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Wage proposal'],
        summary: 'List of wage proposals for the employments of an employer',
        description:
          '__Activity name :__ GetWageProposalsByEmployerId\n\nReturns a list of wage proposals for the employments of the employer.\nA wage proposal is created when an employment reaches the criteria set for the next tier of wage. \nE.G the minimum wage is linked to the age of a person so a wage proposal is created 60 days befor the birthday of an employment linked to the minimum wage and configured for wage proposals.\nVia this functionality the created wage proposal can be approved or rejected resulting in either a new wage record updated to reflect the correct wage or in case of a rejection the employment is disabled for wage proposals.\n',
        operationId: 'GetWageProposalsByEmployerId',
      },
    },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/actualbenefitsanddeductions',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetActualBenefitsAndDeductionsByEmployerIdParams,
      query: ProvidersModel.GetActualBenefitsAndDeductionsByEmployerIdQuery,
      headers: ProvidersModel.GetActualBenefitsAndDeductionsByEmployerIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetActualBenefitsAndDeductionsByEmployerIdResponse400,
        401: ProvidersModel.GetActualBenefitsAndDeductionsByEmployerIdResponse401,
        403: ProvidersModel.GetActualBenefitsAndDeductionsByEmployerIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Actuals'],
        summary: 'List of actual benefitsanddeductions for an employer',
        description:
          '__Activity name:__ GetActualBenefitsAndDeductionsByEmployerId\n    \n\nGet the list of actual benefitsanddeductions for an employer\n',
        operationId: 'GetActualBenefitsAndDeductionsByEmployerId',
      },
    },
  )
  .post(
    '/providers/employers/:employerId/employees/employments/benefitsanddeductions',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostCollectiveBenefitsAndDeductionsByEmployerIdParams,
      headers: ProvidersModel.PostCollectiveBenefitsAndDeductionsByEmployerIdHeaders,
      response: {
        202: t.Void(),
        400: ProvidersModel.PostCollectiveBenefitsAndDeductionsByEmployerIdResponse400,
        401: ProvidersModel.PostCollectiveBenefitsAndDeductionsByEmployerIdResponse401,
        403: ProvidersModel.PostCollectiveBenefitsAndDeductionsByEmployerIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Collective benefits and deductions'],
        summary: 'Create benefits and deductions for multiple employments',
        description:
          '__Activity name :__ PostCollectiveBenefitsAndDeductionsByEmployerId\n\nCreate new benefits and deduction records for multiple employments of an employer\n',
        operationId: 'PostCollectiveBenefitsAndDeductionsByEmployerId',
      },
    },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/calendar/absences',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetCalendarAbsencesByEmployerIdParams,
      query: ProvidersModel.GetCalendarAbsencesByEmployerIdQuery,
      headers: ProvidersModel.GetCalendarAbsencesByEmployerIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetCalendarAbsencesByEmployerIdResponse400,
        401: ProvidersModel.GetCalendarAbsencesByEmployerIdResponse401,
        403: ProvidersModel.GetCalendarAbsencesByEmployerIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Calendar'],
        summary: 'List absences per employment (for calendar)',
        description:
          '__Activity name :__ GetCalendarAbsencesByEmployerId\n\nFor a calendar, this endpoint return the absence calendar items PER specific employment.\n\nThis endpoint only returns objects for which the employment meets the filter settings set at the user level. Note that filter settings are set for a user <-> employer <-> client combination.\n',
        operationId: 'GetCalendarAbsencesByEmployerId',
      },
    },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/calendar/availablehours',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetCalendarAvailableHoursByEmployerIdParams,
      query: ProvidersModel.GetCalendarAvailableHoursByEmployerIdQuery,
      headers: ProvidersModel.GetCalendarAvailableHoursByEmployerIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetCalendarAvailableHoursByEmployerIdResponse400,
        401: ProvidersModel.GetCalendarAvailableHoursByEmployerIdResponse401,
        403: ProvidersModel.GetCalendarAvailableHoursByEmployerIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Calendar'],
        summary: 'List available hours per employment (for calendar)',
        description:
          '__Activity name :__ GetCalendarAvailableHoursByEmployerId\n\nFor a calendar, this endpoint returns the availability of an employment expressed as a pattern for both odd and even weeks. Note that multiple patterns can be active in the time period that is requested using the query parameter `startDate` and `endDate`. While multiple patterns can be returned, on any date only one pattern is active. The patterns do not overlap.\n\nThe available hours for a day are determined by the bi-weekly work pattern (as defined in the Working Hours resource) if such a work pattern is present for the employment. If no bi-weekly work pattern is present and the employment is NOT an on-call employment than the number of standard hours (either shiftHours or deviatingHoursPerWeek) is equally divided over the working days within each week (Monday through Friday).\n\nThis endpoint only returns objects for which the employment meets the filter settings set at the user level. Note that filter settings are set for a user <-> employer <-> client combination.\n',
        operationId: 'GetCalendarAvailableHoursByEmployerId',
      },
    },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/calendar/leave',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetCalendarLeaveByEmployerIdParams,
      query: ProvidersModel.GetCalendarLeaveByEmployerIdQuery,
      headers: ProvidersModel.GetCalendarLeaveByEmployerIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetCalendarLeaveByEmployerIdResponse400,
        401: ProvidersModel.GetCalendarLeaveByEmployerIdResponse401,
        403: ProvidersModel.GetCalendarLeaveByEmployerIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Calendar'],
        summary: 'List leave per employment (for calendar)',
        description:
          "__Activity name :__ GetCalendarLeaveByEmployerId\n\nThis endpoint return the leave calendar items for each employment. Please note: this endpoint only will return calendar items based on leave of the type 'opname'.\n\nThis endpoint only returns objects for which the employment meets the filter settings set at the user level. Note that filter settings are set for a user <-> employer <-> client combination.\n",
        operationId: 'GetCalendarLeaveByEmployerId',
      },
    },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/calendar/leaverequests',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetCalendarLeaveRequestsByEmployerIdParams,
      query: ProvidersModel.GetCalendarLeaveRequestsByEmployerIdQuery,
      headers: ProvidersModel.GetCalendarLeaveRequestsByEmployerIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetCalendarLeaveRequestsByEmployerIdResponse400,
        401: ProvidersModel.GetCalendarLeaveRequestsByEmployerIdResponse401,
        403: ProvidersModel.GetCalendarLeaveRequestsByEmployerIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Calendar'],
        summary: 'List leave requests per employment (for calendar)',
        description:
          "__Activity name :__ GetCalendarLeaveRequestsByEmployerId\n\nFor a calendar, this endpoint return the leave requests calendar items PER specific employment.\n\nPlease note: this endpoint only will return calendar items based on leave request with status 'ingediend'.\n\nThis endpoint only returns objects for which the employment meets the filter settings set at the user level. Note that filter settings are set for a user <-> employer <-> client combination.\n",
        operationId: 'GetCalendarLeaveRequestsByEmployerId',
      },
    },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/comprehensive',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetEmploymentsComprehensiveByEmployerIdParams,
      query: ProvidersModel.GetEmploymentsComprehensiveByEmployerIdQuery,
      headers: ProvidersModel.GetEmploymentsComprehensiveByEmployerIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetEmploymentsComprehensiveByEmployerIdResponse400,
        401: ProvidersModel.GetEmploymentsComprehensiveByEmployerIdResponse401,
        403: ProvidersModel.GetEmploymentsComprehensiveByEmployerIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Employment'],
        summary: 'List of employments with additional entities',
        description:
          '__Activity name :__ GetEmploymentsComprehensiveByEmployerId\n\nGet a list of employments for an employer.  With this version we introduced the "Comprehensive" resource which contains additional entities. \n\nThis endpoint only returns the employments that meet the filter settings set at the user level. Note that filter settings are set for a user <-> employer <-> client combination.\n',
        operationId: 'GetEmploymentsComprehensiveByEmployerId',
      },
    },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/declarations',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetDeclarationsForEmployerIdParams,
      query: ProvidersModel.GetDeclarationsForEmployerIdQuery,
      headers: ProvidersModel.GetDeclarationsForEmployerIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetDeclarationsForEmployerIdResponse400,
        401: ProvidersModel.GetDeclarationsForEmployerIdResponse401,
        403: ProvidersModel.GetDeclarationsForEmployerIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Declarations'],
        summary: 'List of declarations for the employees of an employer',
        description:
          '__Activity name :__ GetDeclarationsByEmployerId\n\nReturns a list of declarations for the employments of the employer\n',
        operationId: 'GetDeclarationsForEmployerId',
      },
    },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/declarations/withattachment',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetDeclarationsWithAttachmentByEmployerIdParams,
      query: ProvidersModel.GetDeclarationsWithAttachmentByEmployerIdQuery,
      headers: ProvidersModel.GetDeclarationsWithAttachmentByEmployerIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetDeclarationsWithAttachmentByEmployerIdResponse400,
        401: ProvidersModel.GetDeclarationsWithAttachmentByEmployerIdResponse401,
        403: ProvidersModel.GetDeclarationsWithAttachmentByEmployerIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Declarations attachments'],
        summary: 'Get a list of declarations with attachment',
        description:
          "__Activity name :__ GetDeclarationsWithAttachmentByEmployerId\n\nGet a list of all declarationId's of declarations that have an attachment to it. \n\nThe attachment is stored in Qwoater, and thus on the background a call to Qwoater will be performed to check whether an attachment is available for a declaration.\n\nIf an attachment is available then a call may be performed to the other endpoint to actually start downloading the attachment for this declaration.\n",
        operationId: 'GetDeclarationsWithAttachmentByEmployerId',
      },
    },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/lastmodifiedversionnumbers',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetEmploymentLastModifiedVersionNumbersByUserParams,
      query: ProvidersModel.GetEmploymentLastModifiedVersionNumbersByUserQuery,
      headers: ProvidersModel.GetEmploymentLastModifiedVersionNumbersByUserHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetEmploymentLastModifiedVersionNumbersByUserResponse400,
        401: ProvidersModel.GetEmploymentLastModifiedVersionNumbersByUserResponse401,
        403: ProvidersModel.GetEmploymentLastModifiedVersionNumbersByUserResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Last modified version numbers'],
        summary: 'List of employment version numbers',
        description:
          "__Activity name :__ GetEmploymentLastModifiedVersionNumbersByEmployerId\n\nThis endpoint is similar to the GetEmployerLastModifiedVersionNumbersByUser endpoint described above. Please check out that description for required context.\n\nIn addition to the version on employer level, this endpoint allows you to check if this employment has any changes since your last synchronization. Consequently, this endpoint may be used to further decrease the amount of required calls when performing a synchronization.\n\nAs can be seen in the set of 'underlying' tables, also changes in Employee information corresponding to the Employment is reflected in the version number.\n\n**How to use**\n\n*Recommended usage*\n* Perform all recommended steps in the description of the employer version number endpoint\n* Use the exact SAME filter parameter to this endpoint. The resulting list will contain only the employment for which changes have occured since your last synchronization.\n",
        operationId: 'GetEmploymentLastModifiedVersionNumbersByUser',
      },
    },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/leaverequests',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetLeaveRequestsForEmployerParams,
      query: ProvidersModel.GetLeaveRequestsForEmployerQuery,
      headers: ProvidersModel.GetLeaveRequestsForEmployerHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetLeaveRequestsForEmployerResponse400,
        401: ProvidersModel.GetLeaveRequestsForEmployerResponse401,
        403: ProvidersModel.GetLeaveRequestsForEmployerResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Leave request'],
        summary: 'List of leave requests for the employees of an employer',
        description:
          '__Activity name :__ GetLeaveRequestsByEmployerId\n\nReturns a list of leave requests for the employments of the employer\n',
        operationId: 'GetLeaveRequestsForEmployer',
      },
    },
  )
  .get(
    '/providers/employers/:employerId/employees/employments/minimized',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetEmploymentsMinimizedByEmployerIdParams,
      query: ProvidersModel.GetEmploymentsMinimizedByEmployerIdQuery,
      headers: ProvidersModel.GetEmploymentsMinimizedByEmployerIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetEmploymentsMinimizedByEmployerIdResponse400,
        401: ProvidersModel.GetEmploymentsMinimizedByEmployerIdResponse401,
        403: ProvidersModel.GetEmploymentsMinimizedByEmployerIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Employment'],
        summary: 'List of employments with fewer fields for performance reasons',
        description:
          '__Activity name :__ GetEmploymentsMinimizedByEmployerId\n\nGet a list of employments for an employer.  With this version we introduced the "Minimized" resource which contains fewer fields.  This version should increase performance when requesting employments for large employer.\n\nThis endpoint only returns the employments that meet the filter settings set at the user level. Note that filter settings are set for a user <-> employer <-> client combination.\n',
        operationId: 'GetEmploymentsMinimizedByEmployerId',
      },
    },
  )
  .post(
    '/providers/employers/:employerId/employees/employments/wages',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PostCollectiveWageByEmployerIdParams,
      headers: ProvidersModel.PostCollectiveWageByEmployerIdHeaders,
      response: {
        202: t.Void(),
        400: ProvidersModel.PostCollectiveWageByEmployerIdResponse400,
        401: ProvidersModel.PostCollectiveWageByEmployerIdResponse401,
        403: ProvidersModel.PostCollectiveWageByEmployerIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Collective wage'],
        summary: 'Create wages for multiple employments',
        description:
          '__Activity name :__ PostCollectiveWageByEmployerId\n\nCreate new grosswage records for multiple employments of an employer\n',
        operationId: 'PostCollectiveWageByEmployerId',
      },
    },
  )
  .get(
    '/providers/employers/:employerId/employees/selfservice',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetEmployeeSelfServiceByEmployerIdParams,
      query: ProvidersModel.GetEmployeeSelfServiceByEmployerIdQuery,
      headers: ProvidersModel.GetEmployeeSelfServiceByEmployerIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetEmployeeSelfServiceByEmployerIdResponse400,
        401: ProvidersModel.GetEmployeeSelfServiceByEmployerIdResponse401,
        403: ProvidersModel.GetEmployeeSelfServiceByEmployerIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Employee self service'],
        summary: "List of employee's and their ESS (WNL) status",
        description:
          "__Activity name :__ GetEmployeeSelfServiceByEmployerId\n\nGet a list of all the employee's and their status regarding to ESS (werknemer.loket).\n",
        operationId: 'GetEmployeeSelfServiceByEmployerId',
      },
    },
  )
  .patch('/providers/employers/:employerId/employees/selfservice', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PatchEmployeeSelfServiceAccessByEmployerIdParams,
    headers: ProvidersModel.PatchEmployeeSelfServiceAccessByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.PatchEmployeeSelfServiceAccessByEmployerIdResponse400,
      401: ProvidersModel.PatchEmployeeSelfServiceAccessByEmployerIdResponse401,
      403: ProvidersModel.PatchEmployeeSelfServiceAccessByEmployerIdResponse403,
      404: t.Void(),
      409: ProvidersModel.PatchEmployeeSelfServiceAccessByEmployerIdResponse409,
      500: t.Void(),
    },
    detail: {
      tags: ['Employee self service'],
      summary: 'Change the ESS access for several employees',
      description:
        '__Activity name :__ PatchEmployeeSelfServiceAccessByEmployerId\n\nThis endpoint allows the user to change the status of access to ESS for several employees of the employer.\n',
      operationId: 'PatchEmployeeSelfServiceAccessByEmployerId',
    },
  })
  .get('/providers/employers/:employerId/employmenttemplates', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetEmploymentTemplatesByEmployerIdParams,
    headers: ProvidersModel.GetEmploymentTemplatesByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetEmploymentTemplatesByEmployerIdResponse400,
      401: ProvidersModel.GetEmploymentTemplatesByEmployerIdResponse401,
      403: ProvidersModel.GetEmploymentTemplatesByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employment template'],
      summary: 'Employment templates',
      description:
        "__Activity name :__ GetEmploymentTemplatesByEmployerId\nGet the employment templates that are available at this employer's level. \n\nAn employment templates (werknemersjabloon) provides as predefined set of values for a new employment.  This is mostly when creating a new employee or employment as this allows the user to apply the template's values and augment this with any specific values.\n",
      operationId: 'GetEmploymentTemplatesByEmployerId',
    },
  })
  .get('/providers/employers/:employerId/externaltenants', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetExternalTenantsByEmployerIdParams,
    headers: ProvidersModel.GetExternalTenantsByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetExternalTenantsByEmployerIdResponse400,
      401: ProvidersModel.GetExternalTenantsByEmployerIdResponse401,
      403: ProvidersModel.GetExternalTenantsByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['External tenant'],
      summary: 'Get available external tenants (employer scope)',
      description:
        '__Activity name:__ GetExternalTenantsByEmployerId\n    \n\nGet a list of external tenants that are available within the scope of this employer.\nAn external tenant may be registered for a Loket user, and may be used to login to Loket using Azure Active Directory. \n',
      operationId: 'GetExternalTenantsByEmployerId',
    },
  })
  .get('/providers/employers/:employerId/functions', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetFunctionsByEmployerIdParams,
    query: ProvidersModel.GetFunctionsByEmployerIdQuery,
    headers: ProvidersModel.GetFunctionsByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetFunctionsByEmployerIdResponse400,
      401: ProvidersModel.GetFunctionsByEmployerIdResponse401,
      403: ProvidersModel.GetFunctionsByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Functions'],
      summary: 'List of functions',
      description:
        '__Activity name :__ GetFunctionsByEmployerId\n\nGet a list of all functions for the employer. This is the point where the functions available for use at employment level (organizational entity) are managed.\n',
      operationId: 'GetFunctionsByEmployerId',
    },
  })
  .post('/providers/employers/:employerId/functions', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PostFunctionByEmployerIdParams,
    headers: ProvidersModel.PostFunctionByEmployerIdHeaders,
    response: {
      201: t.Void(),
      400: ProvidersModel.PostFunctionByEmployerIdResponse400,
      401: ProvidersModel.PostFunctionByEmployerIdResponse401,
      403: ProvidersModel.PostFunctionByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Functions'],
      summary: 'Create a function for an employer',
      description:
        '__Activity name:__ PostFunctionByEmployerId\n    \n\nCreate a function for an employer\n\n__Metadata:__ No metadata\n\n__Defaults:__ No default values\n',
      operationId: 'PostFunctionByEmployerId',
    },
  })
  .post('/providers/employers/:employerId/leave', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PostCollectiveLeaveByEmployerIdParams,
    headers: ProvidersModel.PostCollectiveLeaveByEmployerIdHeaders,
    response: {
      202: t.Void(),
      400: ProvidersModel.PostCollectiveLeaveByEmployerIdResponse400,
      401: ProvidersModel.PostCollectiveLeaveByEmployerIdResponse401,
      403: ProvidersModel.PostCollectiveLeaveByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Collective leave'],
      summary: 'Post leave for multiple employments.',
      description:
        '__Activity name:__ PostCollectiveLeaveByEmployerId\n\nPost leave for a set of employments under an employer.\n\n__Metadata :__ There is no metadata endpoint for this resource.\n\n__Defaults :__ Defaults are available at /defaults.\n',
      operationId: 'PostCollectiveLeaveByEmployerId',
    },
  })
  .get(
    '/providers/employers/:employerId/leave/proposedleavehours',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetProposedLeaveHoursByEmployerIdParams,
      query: ProvidersModel.GetProposedLeaveHoursByEmployerIdQuery,
      headers: ProvidersModel.GetProposedLeaveHoursByEmployerIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetProposedLeaveHoursByEmployerIdResponse400,
        401: ProvidersModel.GetProposedLeaveHoursByEmployerIdResponse401,
        403: ProvidersModel.GetProposedLeaveHoursByEmployerIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Leave'],
        summary: 'Get the proposed number of leave hours for all employments of an employer',
        description:
          '__Activity name :__ GetProposedLeaveHoursByEmployerId\n\nReturns the numberOfHours (only in hours) calculated based on the employments working- hours/schedual \n\n__Note:__  The function will only work if the employment is either linked to no leave policy or linked to only leave policy(s) that use hours as the unit of leave.\n\nFurther more how the leave hours are calculated can be managed in the leave policy with the `applyLeaveSchedule` and `working hours` resource with the field `calculateUsingWorkPattern.leaveHours` The order is as follows. If calculateUsingWorkPattern.leaveHours is true the work patern from workinghours is used otherwise if applyLeaveSchedule is set to true the `leavePattern` is used otherwise the workinghours are used\n',
        operationId: 'GetProposedLeaveHoursByEmployerId',
      },
    },
  )
  .get('/providers/employers/:employerId/leavePolicies', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetLeavePoliciesByEmployerIdParams,
    query: ProvidersModel.GetLeavePoliciesByEmployerIdQuery,
    headers: ProvidersModel.GetLeavePoliciesByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetLeavePoliciesByEmployerIdResponse400,
      401: ProvidersModel.GetLeavePoliciesByEmployerIdResponse401,
      403: ProvidersModel.GetLeavePoliciesByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Leave policy'],
      summary: 'List of all the leave policies',
      description:
        '__Activity name :__ GetLeavePoliciesByEmployerId <br/>  <br/>  Returns all the leave policies for the given employer.\n',
      operationId: 'GetLeavePoliciesByEmployerId',
    },
  })
  .post('/providers/employers/:employerId/leavePolicies', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PostLeavePolicyByEmployerIdParams,
    headers: ProvidersModel.PostLeavePolicyByEmployerIdHeaders,
    response: {
      201: t.Void(),
      400: ProvidersModel.PostLeavePolicyByEmployerIdResponse400,
      401: ProvidersModel.PostLeavePolicyByEmployerIdResponse401,
      403: ProvidersModel.PostLeavePolicyByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Leave policy'],
      summary: 'Create a leave policy',
      description: '__Activity name :__ PostLeavePolicyByEmployerId\n\nAdd a leave policy\n',
      operationId: 'PostLeavePolicyByEmployerId',
    },
  })
  .patch('/providers/employers/:employerId/leavePolicies', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PatchCopyLeavePolicyByEmployerIdParams,
    headers: ProvidersModel.PatchCopyLeavePolicyByEmployerIdHeaders,
    response: {
      201: t.Void(),
      400: ProvidersModel.PatchCopyLeavePolicyByEmployerIdResponse400,
      401: ProvidersModel.PatchCopyLeavePolicyByEmployerIdResponse401,
      403: ProvidersModel.PatchCopyLeavePolicyByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Leave policy'],
      summary: 'Create a leave policy based on an existing leave policy',
      description:
        '__Activity name :__ PatchCopyLeavePolicyByEmployerId\n\nAdd a leave policy based on an existing leave policy at providerlevel. (Create a copy)\n',
      operationId: 'PatchCopyLeavePolicyByEmployerId',
    },
  })
  .get('/providers/employers/:employerId/leavebalances', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetLeaveBalancesByEmployerIdParams,
    query: ProvidersModel.GetLeaveBalancesByEmployerIdQuery,
    headers: ProvidersModel.GetLeaveBalancesByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetLeaveBalancesByEmployerIdResponse400,
      401: ProvidersModel.GetLeaveBalancesByEmployerIdResponse401,
      403: ProvidersModel.GetLeaveBalancesByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Leave balance'],
      summary: 'The leave balance for all employments',
      description:
        '__Activity name :__ GetLeaveBalancesByEmployerId <br/>  <br/>  Returns the yearly leave balances for all employments\n',
      operationId: 'GetLeaveBalancesByEmployerId',
    },
  })
  .get(
    '/providers/employers/:employerId/leavebalances/grouped',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetLeaveBalancesGroupedByEmployerIdParams,
      query: ProvidersModel.GetLeaveBalancesGroupedByEmployerIdQuery,
      headers: ProvidersModel.GetLeaveBalancesGroupedByEmployerIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetLeaveBalancesGroupedByEmployerIdResponse400,
        401: ProvidersModel.GetLeaveBalancesGroupedByEmployerIdResponse401,
        403: ProvidersModel.GetLeaveBalancesGroupedByEmployerIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Leave balance'],
        summary: 'Summed up leave balance total and grouped by',
        description:
          '__Activity name :__ GetLeaveBalancesGroupedByEmployerId <br/>  <br/>  Returns the yearly leave balances total per leave type and total per groupBy\n',
        operationId: 'GetLeaveBalancesGroupedByEmployerId',
      },
    },
  )
  .get('/providers/employers/:employerId/leavetypes', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetLeaveTypesByEmployerIdParams,
    query: ProvidersModel.GetLeaveTypesByEmployerIdQuery,
    headers: ProvidersModel.GetLeaveTypesByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetLeaveTypesByEmployerIdResponse400,
      401: ProvidersModel.GetLeaveTypesByEmployerIdResponse401,
      403: ProvidersModel.GetLeaveTypesByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Leave types'],
      summary: 'List of leave types',
      description:
        '__Activity name :__ GetLeaveTypesByEmployerId\n\nGet a list of all leavetypes for the employer\n',
      operationId: 'GetLeaveTypesByEmployerId',
    },
  })
  .get('/providers/employers/:employerId/leavetypes/:leaveTypeId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetLeaveTypeByEmployerIdAndLeaveTypeIdParams,
    headers: ProvidersModel.GetLeaveTypeByEmployerIdAndLeaveTypeIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetLeaveTypeByEmployerIdAndLeaveTypeIdResponse400,
      401: ProvidersModel.GetLeaveTypeByEmployerIdAndLeaveTypeIdResponse401,
      403: ProvidersModel.GetLeaveTypeByEmployerIdAndLeaveTypeIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Leave types'],
      summary: 'Details of a leave type',
      description:
        '__Activity name:__ GetLeaveTypeByEmployerIdAndLeaveTypeId\n\nGet the details of a leave type\n',
      operationId: 'GetLeaveTypeByEmployerIdAndLeaveTypeId',
    },
  })
  .put('/providers/employers/:employerId/leavetypes/:leaveTypeId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PutLeaveTypeByEmployerIdAndLeaveTypeIdParams,
    headers: ProvidersModel.PutLeaveTypeByEmployerIdAndLeaveTypeIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.PutLeaveTypeByEmployerIdAndLeaveTypeIdResponse400,
      401: ProvidersModel.PutLeaveTypeByEmployerIdAndLeaveTypeIdResponse401,
      403: ProvidersModel.PutLeaveTypeByEmployerIdAndLeaveTypeIdResponse403,
      404: t.Void(),
      409: ProvidersModel.PutLeaveTypeByEmployerIdAndLeaveTypeIdResponse409,
      500: t.Void(),
    },
    detail: {
      tags: ['Leave types'],
      summary: 'Edit the details of a leave type',
      description:
        '__Activity name:__ PutLeaveTypeByEmployerIdAndLeaveTypeId\n\nEdit the details for a leave type\n\n__Metadata :__ There is no metadata endpoint for this resource.\n',
      operationId: 'PutLeaveTypeByEmployerIdAndLeaveTypeId',
    },
  })
  .get('/providers/employers/:employerId/logo', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetEmployerLogoByEmployerIdParams,
    headers: ProvidersModel.GetEmployerLogoByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: ProvidersModel.GetEmployerLogoByEmployerIdResponse401,
      403: ProvidersModel.GetEmployerLogoByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employer'],
      summary: 'Logo of an employer',
      description:
        '__Activity name :__ GetEmployerLogoByEmployerId\n\nThis activity is listed twice in the documentation due to the specified version caching path parameter. Including or exluding this parameter results in slightly different behaviour.\n\n__Caching:__ This resource changes very infrequently and can be cached for a longer period.\n\nGet the logo of the employer. In case no logo is know the service will return a 404.\n',
      operationId: 'GetEmployerLogoByEmployerId',
    },
  })
  .post('/providers/employers/:employerId/logo', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PostEmployerLogoByEmployerIdParams,
    headers: ProvidersModel.PostEmployerLogoByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.PostEmployerLogoByEmployerIdResponse400,
      401: ProvidersModel.PostEmployerLogoByEmployerIdResponse401,
      403: ProvidersModel.PostEmployerLogoByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employer'],
      summary: 'Upload a logo for the employer',
      description:
        '__Activity name :__ PostEmployerLogoByEmployerId\n\nUpload a logo for the employer.\n',
      operationId: 'PostEmployerLogoByEmployerId',
    },
  })
  .delete('/providers/employers/:employerId/logo', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.DeleteEmployerLogoByEmployerIdParams,
    headers: ProvidersModel.DeleteEmployerLogoByEmployerIdHeaders,
    response: {
      200: ProvidersModel.DeleteEmployerLogoByEmployerIdResponse200,
      400: ProvidersModel.DeleteEmployerLogoByEmployerIdResponse400,
      401: ProvidersModel.DeleteEmployerLogoByEmployerIdResponse401,
      403: ProvidersModel.DeleteEmployerLogoByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employer'],
      summary: 'Delete the employer logo',
      description:
        '__Activity name:__ DeleteEmployerLogoByEmployerId\n\nDelete the logo of an employer\n',
      operationId: 'DeleteEmployerLogoByEmployerId',
    },
  })
  .get('/providers/employers/:employerId/logo/:version', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetEmployerLogoByEmployerIdAndVersionParams,
    headers: ProvidersModel.GetEmployerLogoByEmployerIdAndVersionHeaders,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: ProvidersModel.GetEmployerLogoByEmployerIdAndVersionResponse401,
      403: ProvidersModel.GetEmployerLogoByEmployerIdAndVersionResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employer'],
      summary: 'Logo of an employer',
      description:
        '__Activity name :__ GetEmployerLogoByEmployerId\n\nThis activity is listed twice in the documentation due to the specified version caching path parameter. Including or exluding this parameter results in slightly different behaviour.\n\n__Caching:__ This resource changes very infrequently and can be cached for a longer period.\n\nGet the logo of the employer. In case no logo is know the service will return a 404.\n',
      operationId: 'GetEmployerLogoByEmployerIdAndVersion',
    },
  })
  .get('/providers/employers/:employerId/modules', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetModulesByEmployerIdParams,
    headers: ProvidersModel.GetModulesByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetModulesByEmployerIdResponse400,
      401: ProvidersModel.GetModulesByEmployerIdResponse401,
      403: ProvidersModel.GetModulesByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Modules'],
      summary: 'List of modules enabled for the employer',
      description:
        "__Activity name :__ GetModulesByEmployerId\n\nGet the array of the modules enabled for the specified employer. A module enables a certain functionality for the given employer. These are typically called 'producten' in Loket.\n",
      operationId: 'GetModulesByEmployerId',
    },
  })
  .get('/providers/employers/:employerId/nationalholidays', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetNationalHolidaysByEmployerIdParams,
    query: ProvidersModel.GetNationalHolidaysByEmployerIdQuery,
    headers: ProvidersModel.GetNationalHolidaysByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetNationalHolidaysByEmployerIdResponse400,
      401: ProvidersModel.GetNationalHolidaysByEmployerIdResponse401,
      403: ProvidersModel.GetNationalHolidaysByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['National holiday'],
      summary: 'List of national holidays',
      description:
        '__Activity name :__ GetNationalHolidaysByEmployerId\n\nGet a list of all national holidays for the employer\n',
      operationId: 'GetNationalHolidaysByEmployerId',
    },
  })
  .get(
    '/providers/employers/:employerId/nationalholidays/:nationalHolidayId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetNationalHolidaysByEmployerIdAndNationalHolidayIdParams,
      headers: ProvidersModel.GetNationalHolidaysByEmployerIdAndNationalHolidayIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetNationalHolidaysByEmployerIdAndNationalHolidayIdResponse400,
        401: ProvidersModel.GetNationalHolidaysByEmployerIdAndNationalHolidayIdResponse401,
        403: ProvidersModel.GetNationalHolidaysByEmployerIdAndNationalHolidayIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['National holiday'],
        summary: 'Details of a national holiday',
        description:
          '__Activity name:__ GetNationalHolidaysByEmployerIdAndNationalHolidayId\n\nGet the details of a national holiday\n',
        operationId: 'GetNationalHolidaysByEmployerIdAndNationalHolidayId',
      },
    },
  )
  .put(
    '/providers/employers/:employerId/nationalholidays/:nationalHolidayId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PutNationalHolidayByEmployerIdAndNationalHolidayIdParams,
      headers: ProvidersModel.PutNationalHolidayByEmployerIdAndNationalHolidayIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PutNationalHolidayByEmployerIdAndNationalHolidayIdResponse400,
        401: ProvidersModel.PutNationalHolidayByEmployerIdAndNationalHolidayIdResponse401,
        403: ProvidersModel.PutNationalHolidayByEmployerIdAndNationalHolidayIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PutNationalHolidayByEmployerIdAndNationalHolidayIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['National holiday'],
        summary: 'Edit the details of a national holidays',
        description:
          '__Activity name:__ PutNationalHolidayByEmployerIdAndNationalHolidayId\n\nEdit the details for a national holiday\n\n__Metadata :__ There is no metadata endpoint for this resource.\n',
        operationId: 'PutNationalHolidayByEmployerIdAndNationalHolidayId',
      },
    },
  )
  .get('/providers/employers/:employerId/notes', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetEmployerNotesByEmployerIdParams,
    query: ProvidersModel.GetEmployerNotesByEmployerIdQuery,
    headers: ProvidersModel.GetEmployerNotesByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetEmployerNotesByEmployerIdResponse400,
      401: ProvidersModel.GetEmployerNotesByEmployerIdResponse401,
      403: ProvidersModel.GetEmployerNotesByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employer notes'],
      summary: 'Get a list of notes for an employer.',
      description:
        '__Activity name :__ GetEmployerNotesByEmployerId\n\nGet a list of notes, available for the user, for the employer. \n',
      operationId: 'GetEmployerNotesByEmployerId',
    },
  })
  .post('/providers/employers/:employerId/notes', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PostEmployerNoteByEmployerIdParams,
    headers: ProvidersModel.PostEmployerNoteByEmployerIdHeaders,
    response: {
      201: t.Void(),
      400: ProvidersModel.PostEmployerNoteByEmployerIdResponse400,
      401: ProvidersModel.PostEmployerNoteByEmployerIdResponse401,
      403: ProvidersModel.PostEmployerNoteByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employer notes'],
      summary: 'Add a note for an employer',
      description:
        "__Activity name :__ PostEmployerNoteByEmployerId\n\n__Metadata:__ Possible options for fields of the type 'metadata' can be acquired(GET)by adding `/metadata` to the POST URL.\n\n__Defaults:__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.\n",
      operationId: 'PostEmployerNoteByEmployerId',
    },
  })
  .get('/providers/employers/:employerId/notifications', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetNotificationsByEmployerIdParams,
    query: ProvidersModel.GetNotificationsByEmployerIdQuery,
    headers: ProvidersModel.GetNotificationsByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetNotificationsByEmployerIdResponse400,
      401: ProvidersModel.GetNotificationsByEmployerIdResponse401,
      403: ProvidersModel.GetNotificationsByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Notification'],
      summary: 'Get a list of notifications for an employer.',
      description:
        '__Activity name :__ GetNotificationsByEmployerId\n\nGet a list of unread notifications for an employer\n',
      operationId: 'GetNotificationsByEmployerId',
    },
  })
  .get(
    '/providers/employers/:employerId/payrolladministrations',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetPayrollAdministrationsByEmployerIdParams,
      query: ProvidersModel.GetPayrollAdministrationsByEmployerIdQuery,
      headers: ProvidersModel.GetPayrollAdministrationsByEmployerIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetPayrollAdministrationsByEmployerIdResponse400,
        401: ProvidersModel.GetPayrollAdministrationsByEmployerIdResponse401,
        403: ProvidersModel.GetPayrollAdministrationsByEmployerIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Payroll administration'],
        summary: 'List of payroll administrations for an employer',
        description:
          '__Activity name :__ GetPayrollAdministrationsByEmployerId\n\nGet a list of all payroll administrations for an employer\n',
        operationId: 'GetPayrollAdministrationsByEmployerId',
      },
    },
  )
  .get('/providers/employers/:employerId/proforma', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetProformaStatusByEmployerIdParams,
    headers: ProvidersModel.GetProformaStatusByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetProformaStatusByEmployerIdResponse400,
      401: ProvidersModel.GetProformaStatusByEmployerIdResponse401,
      403: ProvidersModel.GetProformaStatusByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Proforma'],
      summary: 'Get the status of proforma for this employer',
      description:
        '__Activity name :__ GetProformaStatusByEmployerId\n\nGet the status of proforma for this employer\n',
      operationId: 'GetProformaStatusByEmployerId',
    },
  })
  .post('/providers/employers/:employerId/proforma/initialize', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PostInitializeProformaByEmployerIdParams,
    headers: ProvidersModel.PostInitializeProformaByEmployerIdHeaders,
    response: {
      202: t.Void(),
      400: ProvidersModel.PostInitializeProformaByEmployerIdResponse400,
      401: ProvidersModel.PostInitializeProformaByEmployerIdResponse401,
      403: ProvidersModel.PostInitializeProformaByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Proforma'],
      summary: 'Initialize the proforma environment',
      description:
        '__Activity name:__ PostInitializeProformaByEmployerId\n\nInitialize a proforma environment (request the copying of data from live to proforma).\n\n__Metadata :__ None\n\n__Defaults :__ None\n',
      operationId: 'PostInitializeProformaByEmployerId',
    },
  })
  .get('/providers/employers/:employerId/providerlogo', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetProviderLogoByEmployerIdParams,
    headers: ProvidersModel.GetProviderLogoByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: ProvidersModel.GetProviderLogoByEmployerIdResponse401,
      403: ProvidersModel.GetProviderLogoByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employer'],
      summary: 'Provider logo',
      description:
        '__Activity name :__ GetProviderLogoByEmployerId\n\nThis activity is listed twice in the documentation due to the specified version caching path parameter. Including or exluding this parameter results in slightly different behaviour.\n\nGet the (deviating) provider logo of the employers. In case no logo is know the service will return a 404.\n\n__Caching:__ This resource changes very infrequently and can be cached for a longer time.',
      operationId: 'GetProviderLogoByEmployerId',
    },
  })
  .get('/providers/employers/:employerId/providerlogo/:version', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetProviderLogoByEmployerIdAndVersionParams,
    headers: ProvidersModel.GetProviderLogoByEmployerIdAndVersionHeaders,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: ProvidersModel.GetProviderLogoByEmployerIdAndVersionResponse401,
      403: ProvidersModel.GetProviderLogoByEmployerIdAndVersionResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employer'],
      summary: 'Provider logo',
      description:
        '__Activity name :__ GetProviderLogoByEmployerId\n\nThis activity is listed twice in the documentation due to the specified version caching path parameter. Including or exluding this parameter results in slightly different behaviour.\n\nGet the (deviating) provider logo of the employers. In case no logo is know the service will return a 404.\n\n__Caching:__ This resource changes very infrequently and can be cached for a longer time.',
      operationId: 'GetProviderLogoByEmployerIdAndVersion',
    },
  })
  .get(
    '/providers/employers/:employerId/useraccessibledepartments',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetUserAccessibleDepartmentsByEmployerIdParams,
      query: ProvidersModel.GetUserAccessibleDepartmentsByEmployerIdQuery,
      headers: ProvidersModel.GetUserAccessibleDepartmentsByEmployerIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetUserAccessibleDepartmentsByEmployerIdResponse400,
        401: ProvidersModel.GetUserAccessibleDepartmentsByEmployerIdResponse401,
        403: ProvidersModel.GetUserAccessibleDepartmentsByEmployerIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Departments'],
        summary: 'List of user accessible departments',
        description:
          '__Activity name :__ GetUserAccessibleDepartmentsByEmployerId\n\nGet a list of all departments for the employer, which are accesible for the current user. \n',
        operationId: 'GetUserAccessibleDepartmentsByEmployerId',
      },
    },
  )
  .get('/providers/employers/:employerId/users', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetEmployerUsersByEmployerIdParams,
    query: ProvidersModel.GetEmployerUsersByEmployerIdQuery,
    headers: ProvidersModel.GetEmployerUsersByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetEmployerUsersByEmployerIdResponse400,
      401: ProvidersModel.GetEmployerUsersByEmployerIdResponse401,
      403: ProvidersModel.GetEmployerUsersByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employer user'],
      summary: 'List of users for an employer',
      description:
        '__Activity name :__ GetEmployerUsersByEmployerId\n\n\n Get the list of users of the employer\n',
      operationId: 'GetEmployerUsersByEmployerId',
    },
  })
  .post('/providers/employers/:employerId/users', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PostEmployerUserByEmployerIdParams,
    headers: ProvidersModel.PostEmployerUserByEmployerIdHeaders,
    response: {
      201: t.Void(),
      400: ProvidersModel.PostEmployerUserByEmployerIdResponse400,
      401: ProvidersModel.PostEmployerUserByEmployerIdResponse401,
      403: ProvidersModel.PostEmployerUserByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employer user'],
      summary: 'Create an SSO or Azure AD user for an employer',
      description:
        "__Activity name :__ PostEmployerUserByEmployerId\n\n__Metadata :__  Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL. \n\nAdd an SSO or Azure AD user for an employer. \n",
      operationId: 'PostEmployerUserByEmployerId',
    },
  })
  .get('/providers/employers/:employerId/users/departments', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetEmployerUsersLinkedDepartmentsByEmployerIdParams,
    query: ProvidersModel.GetEmployerUsersLinkedDepartmentsByEmployerIdQuery,
    headers: ProvidersModel.GetEmployerUsersLinkedDepartmentsByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetEmployerUsersLinkedDepartmentsByEmployerIdResponse400,
      401: ProvidersModel.GetEmployerUsersLinkedDepartmentsByEmployerIdResponse401,
      403: ProvidersModel.GetEmployerUsersLinkedDepartmentsByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Linked departments'],
      summary: 'Get the list of departments that the user has access to',
      description:
        '__Activity name:__ GetEmployerUsersLinkedDepartmentsByEmployerId\n\nGet the list of departments that the user has access to\n',
      operationId: 'GetEmployerUsersLinkedDepartmentsByEmployerId',
    },
  })
  .post('/providers/employers/:employerId/users/invite', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PostInviteEmployerUserByEmployerIdParams,
    headers: ProvidersModel.PostInviteEmployerUserByEmployerIdHeaders,
    response: {
      201: t.Void(),
      400: ProvidersModel.PostInviteEmployerUserByEmployerIdResponse400,
      401: ProvidersModel.PostInviteEmployerUserByEmployerIdResponse401,
      403: ProvidersModel.PostInviteEmployerUserByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employer user'],
      summary: 'Send an invite for an employer user',
      description:
        "__Activity name :__ PostInviteEmployerUserByEmployerId\n\n__Metadata :__  Possible options for fields of the type 'metadata' can be acquired via /providers/employers/{employerId}/users/metadata\n\n__Defaults :__ Default values for a new object can be acquired by via /providers/employers/{employerId}/users/defaults\n\nSend an invite to an user for an employer. \n",
      operationId: 'PostInviteEmployerUserByEmployerId',
    },
  })
  .post('/providers/employers/:employerId/users/link', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PostLinkExistingUserByEmployerIdParams,
    headers: ProvidersModel.PostLinkExistingUserByEmployerIdHeaders,
    response: {
      202: t.Void(),
      400: ProvidersModel.PostLinkExistingUserByEmployerIdResponse400,
      401: ProvidersModel.PostLinkExistingUserByEmployerIdResponse401,
      403: ProvidersModel.PostLinkExistingUserByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employer user'],
      summary: 'Link an existing employer user to this employer.',
      description:
        '__Activity name :__ PostLinkExistingUserByEmployerId\n\n__Metadata :__  No metadata endpoint\n\n__Defaults :__ No default values \n\nLink an existing employer user to this employer. \n',
      operationId: 'PostLinkExistingUserByEmployerId',
    },
  })
  .get(
    '/providers/employers/:employerId/users/:userId/authorizations',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetEmployerUserAuthorizationsByEmployerIdAndUserIdParams,
      query: ProvidersModel.GetEmployerUserAuthorizationsByEmployerIdAndUserIdQuery,
      headers: ProvidersModel.GetEmployerUserAuthorizationsByEmployerIdAndUserIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetEmployerUserAuthorizationsByEmployerIdAndUserIdResponse400,
        401: ProvidersModel.GetEmployerUserAuthorizationsByEmployerIdAndUserIdResponse401,
        403: ProvidersModel.GetEmployerUserAuthorizationsByEmployerIdAndUserIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Employer user authorizations'],
        summary: 'The authorizations for the user',
        description:
          '__Activity name :__ GetEmployerUserAuthorizationsByEmployerIdAndUserId \n\n\n List the available authorizations for the user - employer combination. Note that the employer user can have a different set of authorizations per employer.\n\n\n =============== This endpoint is not yet available ===============\n',
        operationId: 'GetEmployerUserAuthorizationsByEmployerIdAndUserId',
      },
    },
  )
  .patch(
    '/providers/employers/:employerId/users/:userId/authorizations',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PatchEmployerUserAuthorizationsByUserIdParams,
      headers: ProvidersModel.PatchEmployerUserAuthorizationsByUserIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.PatchEmployerUserAuthorizationsByUserIdResponse400,
        401: ProvidersModel.PatchEmployerUserAuthorizationsByUserIdResponse401,
        403: ProvidersModel.PatchEmployerUserAuthorizationsByUserIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Employer user authorizations'],
        summary: 'Manage the employer user authorizations',
        description:
          '__Activity name :__ PatchEmployerUserAuthorizationsByUserId\n\nManage the employer user authorizations and `authorizationSet`.\n\n\nOnly the changes supplied are processed existing records not supplied in the request body will be left unchanged.  e.g. If three authorizations are enabled for the user and a patch is performed with in the body one new authorization with the `isEnabled` = true. The result will be that the user has 4 enabled authorizations.\n',
        operationId: 'PatchEmployerUserAuthorizationsByUserId',
      },
    },
  )
  .patch(
    '/providers/employers/:employerId/users/:userId/departments',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.PatchEmployerUserLinkedDepartmentsByEmployerIdAndUserIdParams,
      headers: ProvidersModel.PatchEmployerUserLinkedDepartmentsByEmployerIdAndUserIdHeaders,
      body: ProvidersModel.PatchEmployerUserLinkedDepartmentsByEmployerIdAndUserIdBody,
      response: {
        200: t.Void(),
        400: ProvidersModel.PatchEmployerUserLinkedDepartmentsByEmployerIdAndUserIdResponse400,
        401: ProvidersModel.PatchEmployerUserLinkedDepartmentsByEmployerIdAndUserIdResponse401,
        403: ProvidersModel.PatchEmployerUserLinkedDepartmentsByEmployerIdAndUserIdResponse403,
        404: t.Void(),
        409: ProvidersModel.PatchEmployerUserLinkedDepartmentsByEmployerIdAndUserIdResponse409,
        500: t.Void(),
      },
      detail: {
        tags: ['Linked departments'],
        summary: 'Link or unlink departments from an user.',
        description:
          "__Activity name:__ PatchEmployerUserLinkedDepartmentsByEmployerIdAndUserId\n\nThis endpoint enables the user to link or unlink multiple 'linkages' with one call.\n",
        operationId: 'PatchEmployerUserLinkedDepartmentsByEmployerIdAndUserId',
      },
    },
  )
  .get('/providers/employers/:employerId/workflows', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetWorkflowsByEmployerIdParams,
    query: ProvidersModel.GetWorkflowsByEmployerIdQuery,
    headers: ProvidersModel.GetWorkflowsByEmployerIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetWorkflowsByEmployerIdResponse400,
      401: ProvidersModel.GetWorkflowsByEmployerIdResponse401,
      403: ProvidersModel.GetWorkflowsByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Workflows'],
      summary: 'Workflows for the employer',
      description:
        '__Activity name:__ GetWorkflowsByEmployerId\n    \n\nGet the list of all workflows for an employer. All as in both open as finished workflows are returned.\n',
      operationId: 'GetWorkflowsByEmployerId',
    },
  })
  .get(
    '/providers/employers/:employerId/workflowtriggermappings',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetWorkflowTriggerMappingsByEmployerIdParams,
      query: ProvidersModel.GetWorkflowTriggerMappingsByEmployerIdQuery,
      headers: ProvidersModel.GetWorkflowTriggerMappingsByEmployerIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetWorkflowTriggerMappingsByEmployerIdResponse400,
        401: ProvidersModel.GetWorkflowTriggerMappingsByEmployerIdResponse401,
        403: ProvidersModel.GetWorkflowTriggerMappingsByEmployerIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Workflow trigger mapping'],
        summary: 'Workflowtrigger to workflowtemplate mapping',
        description:
          '__Activity name:__ GetWorkflowTriggerMappingsByEmployerId\n    \n\nGet the list workflow triggers that are mapped to a workflowTemplate.  Workflow triggers are triggers that trigger a workflow. With this resource one can manage which trigger will trigger what workflow.\n',
        operationId: 'GetWorkflowTriggerMappingsByEmployerId',
      },
    },
  )
  .post('/providers/employers/:employerId/workflowtriggermappings', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PostWorkflowTriggerMappingByEmployerIdParams,
    headers: ProvidersModel.PostWorkflowTriggerMappingByEmployerIdHeaders,
    response: {
      201: t.Void(),
      400: ProvidersModel.PostWorkflowTriggerMappingByEmployerIdResponse400,
      401: ProvidersModel.PostWorkflowTriggerMappingByEmployerIdResponse401,
      403: ProvidersModel.PostWorkflowTriggerMappingByEmployerIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Workflow trigger mapping'],
      summary: 'Create a workflow trigger mapping record for an employer',
      description:
        "__Activity name:__ PostWorkflowTriggerMappingByEmployerId\n    \n\nCreate a workflow trigger mapping record for an employer\n\n__Metadata :__ Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n",
      operationId: 'PostWorkflowTriggerMappingByEmployerId',
    },
  })
  .get('/providers/leavePolicies/:leavePolicyId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetProviderLeavePolicyByLeavePolicyIdParams,
    query: ProvidersModel.GetProviderLeavePolicyByLeavePolicyIdQuery,
    headers: ProvidersModel.GetProviderLeavePolicyByLeavePolicyIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetProviderLeavePolicyByLeavePolicyIdResponse400,
      401: ProvidersModel.GetProviderLeavePolicyByLeavePolicyIdResponse401,
      403: ProvidersModel.GetProviderLeavePolicyByLeavePolicyIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Provider leave policy'],
      summary: 'A single leave policy',
      description:
        '__Activity name :__ GetProviderLeavePolicyByLeavePolicyId\n\nReturns one leave policy',
      operationId: 'GetProviderLeavePolicyByLeavePolicyId',
    },
  })
  .get(
    '/providers/leavePolicies/:leavePolicyId/agebasedleave',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetProviderAgeBasedLeaveByLeavePolicyIdParams,
      query: ProvidersModel.GetProviderAgeBasedLeaveByLeavePolicyIdQuery,
      headers: ProvidersModel.GetProviderAgeBasedLeaveByLeavePolicyIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetProviderAgeBasedLeaveByLeavePolicyIdResponse400,
        401: ProvidersModel.GetProviderAgeBasedLeaveByLeavePolicyIdResponse401,
        403: ProvidersModel.GetProviderAgeBasedLeaveByLeavePolicyIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Provider leave policy'],
        summary: 'Age based leave',
        description:
          '__Activity name :__ GetProviderAgeBasedLeaveByLeavePolicyId <br/>  <br/>  Returns the age based leave for the given leave policy at provider level.\n',
        operationId: 'GetProviderAgeBasedLeaveByLeavePolicyId',
      },
    },
  )
  .get(
    '/providers/leavePolicies/:leavePolicyId/wagebasedleave',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetProviderWageBasedLeaveByLeavePolicyIdParams,
      query: ProvidersModel.GetProviderWageBasedLeaveByLeavePolicyIdQuery,
      headers: ProvidersModel.GetProviderWageBasedLeaveByLeavePolicyIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetProviderWageBasedLeaveByLeavePolicyIdResponse400,
        401: ProvidersModel.GetProviderWageBasedLeaveByLeavePolicyIdResponse401,
        403: ProvidersModel.GetProviderWageBasedLeaveByLeavePolicyIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Provider leave policy'],
        summary: 'Wage based leave',
        description:
          '__Activity name :__ GetProviderWageBasedLeaveByLeavePolicyId <br/>  <br/>  Returns the wage based leave for the given leave policy at provider level.\n',
        operationId: 'GetProviderWageBasedLeaveByLeavePolicyId',
      },
    },
  )
  .get(
    '/providers/leavePolicies/:leavePolicyId/yearsofservicebasedleave',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetProviderYearsOfServiceBasedLeaveByLeavePolicyIdParams,
      query: ProvidersModel.GetProviderYearsOfServiceBasedLeaveByLeavePolicyIdQuery,
      headers: ProvidersModel.GetProviderYearsOfServiceBasedLeaveByLeavePolicyIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetProviderYearsOfServiceBasedLeaveByLeavePolicyIdResponse400,
        401: ProvidersModel.GetProviderYearsOfServiceBasedLeaveByLeavePolicyIdResponse401,
        403: ProvidersModel.GetProviderYearsOfServiceBasedLeaveByLeavePolicyIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Provider leave policy'],
        summary: 'years of service based leave',
        description:
          '__Activity name :__ GetProviderYearsOfServiceBasedLeaveByLeavePolicyId <br/>  <br/>  Returns the years of service based leave for the given leave policy at providerlevel.\n',
        operationId: 'GetProviderYearsOfServiceBasedLeaveByLeavePolicyId',
      },
    },
  )
  .get('/providers/notificationsets/:notificationSetId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetNotificationSetByNotificationSetIdParams,
    headers: ProvidersModel.GetNotificationSetByNotificationSetIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetNotificationSetByNotificationSetIdResponse400,
      401: ProvidersModel.GetNotificationSetByNotificationSetIdResponse401,
      403: ProvidersModel.GetNotificationSetByNotificationSetIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Notification sets'],
      summary: 'Details of a notification set',
      description:
        '__Activity name :__ GetNotificationSetByNotificationSetId \n\n\n Details of an notification set. \n',
      operationId: 'GetNotificationSetByNotificationSetId',
    },
  })
  .get(
    '/providers/users/:providerUserId/configuredexternaltenant',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetConfiguredExternalTenantByProviderUserIdParams,
      query: ProvidersModel.GetConfiguredExternalTenantByProviderUserIdQuery,
      headers: ProvidersModel.GetConfiguredExternalTenantByProviderUserIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetConfiguredExternalTenantByProviderUserIdResponse400,
        401: ProvidersModel.GetConfiguredExternalTenantByProviderUserIdResponse401,
        403: ProvidersModel.GetConfiguredExternalTenantByProviderUserIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['External tenant provider user'],
        summary: 'Configured external tenant for a provider user',
        description:
          '__Activity name :__ GetConfiguredExternalTenantByProviderUserId\n\n\n Get the external tenant that is configured for this specific user. \n',
        operationId: 'GetConfiguredExternalTenantByProviderUserId',
      },
    },
  )
  .patch('/providers/users/:providerUserId/configuredexternaltenant', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PatchConfiguredExternalTenantByProviderUserIdParams,
    headers: ProvidersModel.PatchConfiguredExternalTenantByProviderUserIdHeaders,
    response: {
      201: t.Void(),
      400: ProvidersModel.PatchConfiguredExternalTenantByProviderUserIdResponse400,
      401: ProvidersModel.PatchConfiguredExternalTenantByProviderUserIdResponse401,
      403: ProvidersModel.PatchConfiguredExternalTenantByProviderUserIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['External tenant provider user'],
      summary: 'Add an external tenant for a provider user',
      description:
        '__Activity name :__ PatchConfiguredExternalTenantByProviderUserId\n\n__Metadata :__  N/A.\n\n__Defaults :__ N/A.\n\nModify an external tenant to the list of an configured external tenants for an employer user.\nAn configured external tenant may be removed by sending a request body with both an empty externalTenant object and an empty externalUser object.\n',
      operationId: 'PatchConfiguredExternalTenantByProviderUserId',
    },
  })
  .get('/providers/:providerId/applicationsets', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetApplicationsetsByProviderIdParams,
    query: ProvidersModel.GetApplicationsetsByProviderIdQuery,
    headers: ProvidersModel.GetApplicationsetsByProviderIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetApplicationsetsByProviderIdResponse400,
      401: ProvidersModel.GetApplicationsetsByProviderIdResponse401,
      403: ProvidersModel.GetApplicationsetsByProviderIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Applicationsets'],
      summary: 'List of applicationsets for a provider',
      description:
        '__Activity name:__ GetApplicationsetsByProviderId\n    \n\nGet the list of Applicationsets for a provider. \n',
      operationId: 'GetApplicationsetsByProviderId',
    },
  })
  .post('/providers/:providerId/applicationsets', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PostApplicationSetByProviderIdParams,
    headers: ProvidersModel.PostApplicationSetByProviderIdHeaders,
    response: {
      201: t.Void(),
      400: ProvidersModel.PostApplicationSetByProviderIdResponse400,
      401: ProvidersModel.PostApplicationSetByProviderIdResponse401,
      403: ProvidersModel.PostApplicationSetByProviderIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Applicationsets'],
      summary: 'Create an applicationset for a provider',
      description:
        '__Activity name:__ PostApplicationSetByProviderId\n    \n\nCreate an applicationset for a provider.\n',
      operationId: 'PostApplicationSetByProviderId',
    },
  })
  .get('/providers/:providerId/authorizations', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetAuthorizationsByProviderIdParams,
    headers: ProvidersModel.GetAuthorizationsByProviderIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetAuthorizationsByProviderIdResponse400,
      401: ProvidersModel.GetAuthorizationsByProviderIdResponse401,
      403: ProvidersModel.GetAuthorizationsByProviderIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Authorizations'],
      summary: 'List of authorized activities with regard to the provider',
      description:
        '__Activity name :__ GetAuthorizationsByProviderId\n\n\n\n\nGet the array of activities the user is authenticated for with regard to the specified provider. This endpoint is only accessible for providerusers.\n',
      operationId: 'GetAuthorizationsByProviderId',
    },
  })
  .get('/providers/:providerId/authorizationsets', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetAuthorizationSetsByProviderIdParams,
    query: ProvidersModel.GetAuthorizationSetsByProviderIdQuery,
    headers: ProvidersModel.GetAuthorizationSetsByProviderIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetAuthorizationSetsByProviderIdResponse400,
      401: ProvidersModel.GetAuthorizationSetsByProviderIdResponse401,
      403: ProvidersModel.GetAuthorizationSetsByProviderIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Authorization sets'],
      summary: 'List of authorization sets',
      description:
        '__Activity name :__ GetAuthorizationSetsByProviderId \n\n\n List the available authorization sets. \n',
      operationId: 'GetAuthorizationSetsByProviderId',
    },
  })
  .get('/providers/:providerId/billableitems', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetBillableItemsByProviderIdParams,
    query: ProvidersModel.GetBillableItemsByProviderIdQuery,
    headers: ProvidersModel.GetBillableItemsByProviderIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetBillableItemsByProviderIdResponse400,
      401: ProvidersModel.GetBillableItemsByProviderIdResponse401,
      403: ProvidersModel.GetBillableItemsByProviderIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Billable items'],
      summary: 'List of billable items',
      description:
        '__Activity name :__ GetBillableItemsByProviderId\n\nGet a list of all billable items for the provider. \n',
      operationId: 'GetBillableItemsByProviderId',
    },
  })
  .get('/providers/:providerId/emailidentities', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetEmailIdentitiesByProviderIdParams,
    query: ProvidersModel.GetEmailIdentitiesByProviderIdQuery,
    headers: ProvidersModel.GetEmailIdentitiesByProviderIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetEmailIdentitiesByProviderIdResponse400,
      401: ProvidersModel.GetEmailIdentitiesByProviderIdResponse401,
      403: ProvidersModel.GetEmailIdentitiesByProviderIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['EmailIdentities'],
      summary: 'List of EmailIdentities for a provider',
      description:
        '__Activity name:__ GetEmailIdentitiesByProviderId\n    \n\nGet the list of EmailIdentities for a provider. \n',
      operationId: 'GetEmailIdentitiesByProviderId',
    },
  })
  .post('/providers/:providerId/emailidentities', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PostEmailIdentityByProviderIdParams,
    headers: ProvidersModel.PostEmailIdentityByProviderIdHeaders,
    response: {
      201: t.Void(),
      400: ProvidersModel.PostEmailIdentityByProviderIdResponse400,
      401: ProvidersModel.PostEmailIdentityByProviderIdResponse401,
      403: ProvidersModel.PostEmailIdentityByProviderIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['EmailIdentities'],
      summary: 'Create an EmailIdentity for a provider',
      description:
        '__Activity name:__ PostEmailIdentityByProviderId\n    \n\nCreate an EmailIdentity for a provider.\n',
      operationId: 'PostEmailIdentityByProviderId',
    },
  })
  .post('/providers/:providerId/emailidentities/verify', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PostVerifyEmailIdentityByProviderIdParams,
    headers: ProvidersModel.PostVerifyEmailIdentityByProviderIdHeaders,
    response: {
      201: t.Void(),
      400: ProvidersModel.PostVerifyEmailIdentityByProviderIdResponse400,
      401: ProvidersModel.PostVerifyEmailIdentityByProviderIdResponse401,
      403: ProvidersModel.PostVerifyEmailIdentityByProviderIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['EmailIdentities'],
      summary: 'Verify an EmailIdentity for a provider',
      description:
        '__Activity name:__ PostVerifyEmailIdentityByProviderId\n    \n\nVerify an EmailIdentity for a provider. The verficationstatus will we saved and used by Loket when sending email. \n',
      operationId: 'PostVerifyEmailIdentityByProviderId',
    },
  })
  .get('/providers/:providerId/emailtemplates', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetEmailTemplatesByProviderIdParams,
    query: ProvidersModel.GetEmailTemplatesByProviderIdQuery,
    headers: ProvidersModel.GetEmailTemplatesByProviderIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetEmailTemplatesByProviderIdResponse400,
      401: ProvidersModel.GetEmailTemplatesByProviderIdResponse401,
      403: ProvidersModel.GetEmailTemplatesByProviderIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Emailtemplates'],
      summary: 'List email templates for an provider',
      description:
        '__Activity name :__ GetEmailTemplatesByProviderId\n\nGet a list of the email templates for an provider.\n\n__Note:__ Email templates can be defined on employer, provider and loket level. This endpoint returns for each emailtype the email template which is currently in use for the provider.\n',
      operationId: 'GetEmailTemplatesByProviderId',
    },
  })
  .get(
    '/providers/:providerId/emailtemplates/:emailTemplateId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ProvidersModel.GetEmailTemplateByProviderIdAndEmailTemplateIdParams,
      query: ProvidersModel.GetEmailTemplateByProviderIdAndEmailTemplateIdQuery,
      headers: ProvidersModel.GetEmailTemplateByProviderIdAndEmailTemplateIdHeaders,
      response: {
        200: t.Void(),
        400: ProvidersModel.GetEmailTemplateByProviderIdAndEmailTemplateIdResponse400,
        401: ProvidersModel.GetEmailTemplateByProviderIdAndEmailTemplateIdResponse401,
        403: ProvidersModel.GetEmailTemplateByProviderIdAndEmailTemplateIdResponse403,
        404: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Emailtemplates'],
        summary: 'Details of an email template',
        description:
          '__Activity name :__ GetEmailTemplateByProviderIdAndEmailTemplateId\n\nGet the details of an email template. The available email template placeholders can be aquired by adding /metadata to the url.\n',
        operationId: 'GetEmailTemplateByProviderIdAndEmailTemplateId',
      },
    },
  )
  .post('/providers/:providerId/employers', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.PostEmployerByProviderIdParams,
    headers: ProvidersModel.PostEmployerByProviderIdHeaders,
    response: {
      201: t.Void(),
      400: ProvidersModel.PostEmployerByProviderIdResponse400,
      401: ProvidersModel.PostEmployerByProviderIdResponse401,
      403: ProvidersModel.PostEmployerByProviderIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Employer'],
      summary: 'Create an employer',
      description:
        "__Activity name :__ PostEmployerByProviderId\n\nCreate an employee for the provider (administratiekantoor) identified by the given providerId.\nPlease take note of the following; a newly created Employer is not immediately accessible for the user. As this would require adding the Employer to a specific Loket team (which is a separate activity)\n\n__Metadata :__  Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ Default values for a new object can be acquired by adding `/defaults' to the POST URL.",
      operationId: 'PostEmployerByProviderId',
    },
  })
  .get('/providers/:providerId/externaltenants', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetExternalTenantsByProviderIdParams,
    headers: ProvidersModel.GetExternalTenantsByProviderIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetExternalTenantsByProviderIdResponse400,
      401: ProvidersModel.GetExternalTenantsByProviderIdResponse401,
      403: ProvidersModel.GetExternalTenantsByProviderIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['External tenant'],
      summary: 'Get available external tenants (provider scope)',
      description:
        '__Activity name:__ GetExternalTenantsByProviderId\n    \n\nGet a list of external tenants that are available within the scope of this provider.\nAn external tenant may be registered for a Loket user, and may be used to login to Loket using Azure Active Directory. \n',
      operationId: 'GetExternalTenantsByProviderId',
    },
  })
  .get('/providers/:providerId/leavePolicies', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetProviderLeavePoliciesByProviderIdParams,
    query: ProvidersModel.GetProviderLeavePoliciesByProviderIdQuery,
    headers: ProvidersModel.GetProviderLeavePoliciesByProviderIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetProviderLeavePoliciesByProviderIdResponse400,
      401: ProvidersModel.GetProviderLeavePoliciesByProviderIdResponse401,
      403: ProvidersModel.GetProviderLeavePoliciesByProviderIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Provider leave policy'],
      summary: 'List of all the leave policies at provider level.',
      description:
        '__Activity name :__ GetProviderLeavePoliciesByProviderId <br/>  <br/>  Returns all the leave policies for the given provider. These leave policies can be used to define a leave policy at employer level.\n',
      operationId: 'GetProviderLeavePoliciesByProviderId',
    },
  })
  .get('/providers/:providerId/logo', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetProviderLogoParams,
    headers: ProvidersModel.GetProviderLogoHeaders,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: ProvidersModel.GetProviderLogoResponse401,
      403: ProvidersModel.GetProviderLogoResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Provider'],
      summary: 'Download the provider logo',
      description:
        '__Activity name :__ GetProviderLogo\n\nThis activity is listed twice in the documentation due to the specified version caching path parameter. Including or exluding this parameter results in slightly different behaviour.\n\n__Caching:__ This resource changes very infrequently and can be cached for a longer time.\n\nGet the logo of the provider of the user. In case no logo is know the service will return a 404.',
      operationId: 'GetProviderLogo',
    },
  })
  .get('/providers/:providerId/logo/:version', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetProviderLogoByVersionParams,
    headers: ProvidersModel.GetProviderLogoByVersionHeaders,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: ProvidersModel.GetProviderLogoByVersionResponse401,
      403: ProvidersModel.GetProviderLogoByVersionResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Provider'],
      summary: 'Download the provider logo',
      description:
        '__Activity name :__ GetProviderLogo\n\nThis activity is listed twice in the documentation due to the specified version caching path parameter. Including or exluding this parameter results in slightly different behaviour.\n\n__Caching:__ This resource changes very infrequently and can be cached for a longer time.\n\nGet the logo of the provider of the user. In case no logo is know the service will return a 404.',
      operationId: 'GetProviderLogoByVersion',
    },
  })
  .get('/providers/:providerId/notificationsets', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetNotificationSetsByProviderIdParams,
    query: ProvidersModel.GetNotificationSetsByProviderIdQuery,
    headers: ProvidersModel.GetNotificationSetsByProviderIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetNotificationSetsByProviderIdResponse400,
      401: ProvidersModel.GetNotificationSetsByProviderIdResponse401,
      403: ProvidersModel.GetNotificationSetsByProviderIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Notification sets'],
      summary: 'List of notification sets',
      description:
        '__Activity name :__ GetNotificationSetsByProviderId \n\n\n List the available notification sets. \n',
      operationId: 'GetNotificationSetsByProviderId',
    },
  })
  .get('/providers/:providerId/payrollprocessstatus', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.GetPayrollProcessStatusByProviderIdParams,
    query: ProvidersModel.GetPayrollProcessStatusByProviderIdQuery,
    headers: ProvidersModel.GetPayrollProcessStatusByProviderIdHeaders,
    response: {
      200: t.Void(),
      400: ProvidersModel.GetPayrollProcessStatusByProviderIdResponse400,
      401: ProvidersModel.GetPayrollProcessStatusByProviderIdResponse401,
      403: ProvidersModel.GetPayrollProcessStatusByProviderIdResponse403,
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Payroll process status'],
      summary: 'Payroll status for each administration.',
      description:
        "__Activity name :__ GetPayrollProcessStatusByProviderId\n\n__Metadata :__  Possible options for fields of the type 'metadata' can be acquired (GET) by adding `/metadata` to the POST URL.\n\n__Defaults :__ The default value for payrollPeriod.payrollPeriodId can be acquired by adding `/defaults' to the POST URL. \n\nReturns an array of objects. Each object contains information about the payroll administration and the payroll processes status.\n",
      operationId: 'GetPayrollProcessStatusByProviderId',
    },
  })

import { Elysia, t } from 'elysia'
import {
  AEAssessmentSchema,
  CisInstructionSchema,
  CisLineSchema,
  CisLineTypeSchema,
  CisTransactionSchema,
  CommentarySchema,
  DpsMessageSchema,
  EmployeeSchema,
  EmployeeSecretSchema,
  EmployeeSummarySchema,
  EmployerSchema,
  EmployerSecretSchema,
  EmployerSummarySchema,
  ErrorModelSchema,
  HolidaySchemeSchema,
  JournalInstructionSchema,
  JournalLineSchema,
  LinkSchema,
  LinkCollectionSchema,
  NominalCodeSchema,
  PayCodeSchema,
  PayInstructionSchema,
  PayLineSchema,
  PayRunSchema,
  PayScheduleSchema,
  PensionSchema,
  ReportLineSchema,
  ReportingInstructionSchema,
  RtiTransactionBaseSchema,
  SubContractorSchema,
  TagSchema,
  ThirdPartyTransactionSchema,
} from '../../components/schemas'
import { EmployerModel } from './model'

export const employer = new Elysia()
  .model({
    AEAssessment: AEAssessmentSchema,
    CisInstruction: CisInstructionSchema,
    CisLine: CisLineSchema,
    CisLineType: CisLineTypeSchema,
    CisTransaction: CisTransactionSchema,
    Commentary: CommentarySchema,
    DpsMessage: DpsMessageSchema,
    Employee: EmployeeSchema,
    EmployeeSecret: EmployeeSecretSchema,
    EmployeeSummary: EmployeeSummarySchema,
    Employer: EmployerSchema,
    EmployerSecret: EmployerSecretSchema,
    EmployerSummary: EmployerSummarySchema,
    ErrorModel: ErrorModelSchema,
    HolidayScheme: HolidaySchemeSchema,
    JournalInstruction: JournalInstructionSchema,
    JournalLine: JournalLineSchema,
    Link: LinkSchema,
    LinkCollection: LinkCollectionSchema,
    NominalCode: NominalCodeSchema,
    PayCode: PayCodeSchema,
    PayInstruction: PayInstructionSchema,
    PayLine: PayLineSchema,
    PayRun: PayRunSchema,
    PaySchedule: PayScheduleSchema,
    Pension: PensionSchema,
    ReportLine: ReportLineSchema,
    ReportingInstruction: ReportingInstructionSchema,
    RtiTransactionBase: RtiTransactionBaseSchema,
    SubContractor: SubContractorSchema,
    Tag: TagSchema,
    ThirdPartyTransaction: ThirdPartyTransactionSchema,
  })
  .get('/Employer/:EmployerId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetEmployerParams,
    headers: EmployerModel.GetEmployerHeaders,
    response: {
      200: 'Employer',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employer'],
      summary: 'Gets the employer',
      description: 'Get the specified employer object',
      operationId: 'GetEmployer',
    },
  })
  .put('/Employer/:EmployerId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.PutEmployerParams,
    headers: EmployerModel.PutEmployerHeaders,
    body: 'Employer',
    response: {
      200: 'Employer',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employer'],
      summary: 'Updates the Employer',
      description: 'Updates the existing specified employer object',
      operationId: 'PutEmployer',
    },
  })
  .delete('/Employer/:EmployerId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.DeleteEmployerParams,
    headers: EmployerModel.DeleteEmployerHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employer'],
      summary: 'Delete an Employer',
      description: 'Delete the specified employer',
      operationId: 'DeleteEmployer',
    },
  })
  .patch('/Employer/:EmployerId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.PatchEmployerParams,
    headers: EmployerModel.PatchEmployerHeaders,
    body: 'Employer',
    response: {
      200: 'Employer',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employer'],
      summary: 'Patches the employer',
      description: 'Patches the specified employer with the supplied values',
      operationId: 'PatchEmployer',
    },
  })
  .get('/Employer/:EmployerId/CisLineType/:CisLineTypeId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetCisLineTypeFromEmployerParams,
    headers: EmployerModel.GetCisLineTypeFromEmployerHeaders,
    response: {
      200: 'CisLineType',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['CIS'],
      summary: 'Get CIS line type from employer',
      description: 'Gets the specified CIS line type from employer.',
      operationId: 'GetCisLineTypeFromEmployer',
    },
  })
  .put('/Employer/:EmployerId/CisLineType/:CisLineTypeId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.PutCisLineTypeIntoEmployerParams,
    headers: EmployerModel.PutCisLineTypeIntoEmployerHeaders,
    body: 'CisLineType',
    response: {
      200: 'CisLineType',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['CIS'],
      summary: 'Updates the CIS line type',
      description: 'Updates the existing specified CIS line type object',
      operationId: 'PutCisLineTypeIntoEmployer',
    },
  })
  .delete('/Employer/:EmployerId/CisLineType/:CisLineTypeId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.DeleteCisLineTypeParams,
    headers: EmployerModel.DeleteCisLineTypeHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['CIS'],
      summary: 'Delete an CIS line type',
      description: 'Delete the specified CIS line type',
      operationId: 'DeleteCisLineType',
    },
  })
  .get('/Employer/:EmployerId/CisLineType/:CisLineTypeId/Tag/:TagId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetTagFromCisLineTypeParams,
    headers: EmployerModel.GetTagFromCisLineTypeHeaders,
    response: {
      200: 'Tag',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'CIS'],
      summary: 'Get CIS line type tag',
      description: 'Gets the tag from the CIS line type',
      operationId: 'GetTagFromCisLineType',
    },
  })
  .put('/Employer/:EmployerId/CisLineType/:CisLineTypeId/Tag/:TagId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.PutCisLineTypeTagParams,
    headers: EmployerModel.PutCisLineTypeTagHeaders,
    response: {
      200: 'Tag',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'CIS'],
      summary: 'Insert CIS line type tag',
      description: 'Inserts a new tag on the CIS line type',
      operationId: 'PutCisLineTypeTag',
    },
  })
  .delete(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId/Tag/:TagId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.DeleteCisLineTypeTagParams,
      headers: EmployerModel.DeleteCisLineTypeTagHeaders,
      response: {
        200: t.Void(),
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging', 'CIS'],
        summary: 'Delete CIS line type tag',
        description: 'Deletes a tag from the CIS line type',
        operationId: 'DeleteCisLineTypeTag',
      },
    },
  )
  .get('/Employer/:EmployerId/CisLineType/:CisLineTypeId/Tags', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetTagsFromCisLineTypeParams,
    headers: EmployerModel.GetTagsFromCisLineTypeHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'CIS'],
      summary: 'Get all tags from the CIS line type',
      description: 'Gets all the tags from the CIS line type',
      operationId: 'GetTagsFromCisLineType',
    },
  })
  .get('/Employer/:EmployerId/CisLineTypes', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetCisLineTypesFromEmployerParams,
    headers: EmployerModel.GetCisLineTypesFromEmployerHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['CIS'],
      summary: 'Get CIS line types from employer.',
      description: 'Get links to all CIS line types for the specified employer.',
      operationId: 'GetCisLineTypesFromEmployer',
    },
  })
  .post('/Employer/:EmployerId/CisLineTypes', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.PostCisLineTypeIntoEmployerParams,
    headers: EmployerModel.PostCisLineTypeIntoEmployerHeaders,
    body: 'CisLineType',
    response: {
      201: 'Link',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['CIS'],
      summary: 'Create a new CIS line type',
      description: 'Create a new CIS line type object',
      operationId: 'PostCisLineTypeIntoEmployer',
    },
  })
  .get('/Employer/:EmployerId/CisLineTypes/Tag/:TagId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetCisLineTypesWithTagParams,
    headers: EmployerModel.GetCisLineTypesWithTagHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'CIS'],
      summary: 'Get CIS line types with tag',
      description: 'Gets the CIS line type with the tag',
      operationId: 'GetCisLineTypesWithTag',
    },
  })
  .get('/Employer/:EmployerId/CisLineTypes/Tags', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetAllCisLineTypeTagsParams,
    headers: EmployerModel.GetAllCisLineTypeTagsHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'CIS'],
      summary: 'Get all CIS line type tags',
      description: 'Gets all the CIS line type tags',
      operationId: 'GetAllCisLineTypeTags',
    },
  })
  .get('/Employer/:EmployerId/CisTransaction/:CisTransactionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetCisTransactionFromEmployerParams,
    headers: EmployerModel.GetCisTransactionFromEmployerHeaders,
    response: {
      200: 'CisTransaction',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['CIS'],
      summary: 'Get the CIS transaction',
      description: 'Returns the specified CIS transaction',
      operationId: 'GetCisTransactionFromEmployer',
    },
  })
  .delete('/Employer/:EmployerId/CisTransaction/:CisTransactionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.DeleteCisTransactionParams,
    headers: EmployerModel.DeleteCisTransactionHeaders,
    response: {
      200: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['CIS'],
      summary: 'Delete the CIS transaction',
      description: 'Deletes the specified CIS transaction',
      operationId: 'DeleteCisTransaction',
    },
  })
  .get('/Employer/:EmployerId/CisTransactions', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetCisTransactionsFromEmployerParams,
    headers: EmployerModel.GetCisTransactionsFromEmployerHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['CIS'],
      summary: 'Get all CIS transactions for the employer',
      description: 'Get links for all CIS transactions for the specified employer',
      operationId: 'GetCisTransactionsFromEmployer',
    },
  })
  .get('/Employer/:EmployerId/DpsMessage/:DpsMessageId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetDpsMessageFromEmployerParams,
    headers: EmployerModel.GetDpsMessageFromEmployerHeaders,
    response: {
      200: 'DpsMessage',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['DpsMessage'],
      summary: 'Gets the DPS message',
      description: 'Gets the DPS message',
      operationId: 'GetDpsMessageFromEmployer',
    },
  })
  .put('/Employer/:EmployerId/DpsMessage/:DpsMessageId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.PutDpsMessageParams,
    headers: EmployerModel.PutDpsMessageHeaders,
    response: {
      201: 'DpsMessage',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['DpsMessage'],
      summary: 'Puts the DPS message',
      description: 'Puts the DPS message',
      operationId: 'PutDpsMessage',
    },
  })
  .delete('/Employer/:EmployerId/DpsMessage/:DpsMessageId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.DeleteDpsMessageParams,
    headers: EmployerModel.DeleteDpsMessageHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['DpsMessage'],
      summary: 'Deletes the DPS message',
      description: 'Deletes the DPS message',
      operationId: 'DeleteDpsMessage',
    },
  })
  .patch('/Employer/:EmployerId/DpsMessage/:DpsMessageId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.PatchDpsMessageParams,
    headers: EmployerModel.PatchDpsMessageHeaders,
    response: {
      200: 'DpsMessage',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['DpsMessage'],
      summary: 'Patches the DPS message',
      description: 'Patches the specified DPS message with the supplied values',
      operationId: 'PatchDpsMessage',
    },
  })
  .get('/Employer/:EmployerId/DpsMessages', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetDpsMessagesFromEmployerParams,
    headers: EmployerModel.GetDpsMessagesFromEmployerHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['DpsMessage'],
      summary: 'Gets the DPS messages',
      description: 'Gets the DPS message links',
      operationId: 'GetDpsMessagesFromEmployer',
    },
  })
  .post('/Employer/:EmployerId/DpsMessages', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.PostDpsMessageParams,
    headers: EmployerModel.PostDpsMessageHeaders,
    response: {
      201: 'Link',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['DpsMessage'],
      summary: 'Posta the DPS message',
      description: 'Insert new DPS message',
      operationId: 'PostDpsMessage',
    },
  })
  .get('/Employer/:EmployerId/Employee/:EmployeeId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetEmployeeFromEmployerParams,
    headers: EmployerModel.GetEmployeeFromEmployerHeaders,
    response: {
      200: 'Employee',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employee'],
      summary: 'Get employee from employer',
      description: 'Gets the specified employee from employer by employee code.',
      operationId: 'GetEmployeeFromEmployer',
    },
  })
  .put('/Employer/:EmployerId/Employee/:EmployeeId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.PutEmployeeIntoEmployerParams,
    headers: EmployerModel.PutEmployeeIntoEmployerHeaders,
    body: 'Employee',
    response: {
      200: 'Employee',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employee'],
      summary: 'Updates the Employee',
      description: 'Updates the existing specified employee object',
      operationId: 'PutEmployeeIntoEmployer',
    },
  })
  .delete('/Employer/:EmployerId/Employee/:EmployeeId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.DeleteEmployeeParams,
    headers: EmployerModel.DeleteEmployeeHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employee'],
      summary: 'Delete an Employee',
      description: 'Delete the specified employee',
      operationId: 'DeleteEmployee',
    },
  })
  .patch('/Employer/:EmployerId/Employee/:EmployeeId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.PatchEmployeeParams,
    headers: EmployerModel.PatchEmployeeHeaders,
    body: 'Employee',
    response: {
      200: 'Employee',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employee'],
      summary: 'Patches the employee',
      description: 'Patches the specified employee with the supplied values',
      operationId: 'PatchEmployee',
    },
  })
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/AEAssessment/:AEAssessmentId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetAEAssessmentFromEmployeeParams,
      headers: EmployerModel.GetAEAssessmentFromEmployeeHeaders,
      response: {
        200: 'AEAssessment',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['AEAssessment', 'Employee'],
        summary: 'Get the auto enrolment assessment',
        description: 'Gets the auto enrolment assessment from the specified employee',
        operationId: 'GetAEAssessmentFromEmployee',
      },
    },
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId/AEAssessment/:AEAssessmentId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.PutNewAEAssessmentParams,
      headers: EmployerModel.PutNewAEAssessmentHeaders,
      body: 'AEAssessment',
      response: {
        200: 'AEAssessment',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['AEAssessment'],
        summary: 'Insert new auto enrolment assessment',
        description:
          'Creates a new auto enrolment assessment for the employee. Used to insert historical assessments',
        operationId: 'PutNewAEAssessment',
      },
    },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/AEAssessment/:AEAssessmentId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.DeleteAEAssessmentParams,
      headers: EmployerModel.DeleteAEAssessmentHeaders,
      response: {
        200: t.Void(),
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['AEAssessment'],
        summary: 'Delete auto enrolment assessment',
        description:
          'Deletes an existing auto enrolment assessment for the employee. Used to remove historical assessments',
        operationId: 'DeleteAEAssessment',
      },
    },
  )
  .get('/Employer/:EmployerId/Employee/:EmployeeId/AEAssessments', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetAEAssessmentsFromEmployeeParams,
    headers: EmployerModel.GetAEAssessmentsFromEmployeeHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['AEAssessment', 'Employee'],
      summary: 'Get the auto enrolment assessments',
      description: 'Gets all auto enrolment assessments from the specified employee',
      operationId: 'GetAEAssessmentsFromEmployee',
    },
  })
  .post(
    '/Employer/:EmployerId/Employee/:EmployeeId/AEAssessments',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.PostNewAEAssessmentParams,
      headers: EmployerModel.PostNewAEAssessmentHeaders,
      body: 'AEAssessment',
      response: {
        200: 'Link',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['AEAssessment'],
        summary: 'Insert new auto enrolment assessment',
        description:
          'Creates a new auto enrolment assessment for the employee. Used to insert historical assessments',
        operationId: 'PostNewAEAssessment',
      },
    },
  )
  .get('/Employer/:EmployerId/Employee/:EmployeeId/Commentaries', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetCommentariesFromEmployeeParams,
    headers: EmployerModel.GetCommentariesFromEmployeeHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employee'],
      summary: 'Get links to all commentaries for the specified employee',
      description: 'Get links to all commentaries for the specified employee.',
      operationId: 'GetCommentariesFromEmployee',
    },
  })
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Commentary/:CommentaryId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetCommentaryFromEmployeeParams,
      headers: EmployerModel.GetCommentaryFromEmployeeHeaders,
      response: {
        200: 'Commentary',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Employee'],
        summary: 'Get commentary from employee',
        description: 'Gets the specified commentary report from the employee',
        operationId: 'GetCommentaryFromEmployee',
      },
    },
  )
  .get('/Employer/:EmployerId/Employee/:EmployeeId/JournalLines', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetJournalLinesFromEmployeeParams,
    headers: EmployerModel.GetJournalLinesFromEmployeeHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Journals'],
      summary: 'Gets the journal Lines from the specified employee',
      description: 'Get links to all journal lines for the specified employee',
      operationId: 'GetJournalLinesFromEmployee',
    },
  })
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetPayInstructionFromEmployeeParams,
      headers: EmployerModel.GetPayInstructionFromEmployeeHeaders,
      response: {
        200: 'PayInstruction',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['PayInstruction'],
        summary: 'Gets the specified pay instruction from the employee',
        description: 'Returns the specified pay instruction from employee',
        operationId: 'GetPayInstructionFromEmployee',
      },
    },
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.PutPayInstructionParams,
      headers: EmployerModel.PutPayInstructionHeaders,
      body: 'PayInstruction',
      response: {
        200: 'PayInstruction',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['PayInstruction'],
        summary: 'Update a Pay Instruction',
        description: 'Updates the existing specified pay instruction object',
        operationId: 'PutPayInstruction',
      },
    },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.DeletePayInstructionParams,
      headers: EmployerModel.DeletePayInstructionHeaders,
      response: {
        204: t.Void(),
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['PayInstruction'],
        summary: 'Deletes a pay instruction',
        description: 'Delete the specified pay instruction',
        operationId: 'DeletePayInstruction',
      },
    },
  )
  .patch(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.PatchPayInstructionParams,
      headers: EmployerModel.PatchPayInstructionHeaders,
      body: 'PayInstruction',
      response: {
        200: 'PayInstruction',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['PayInstruction'],
        summary: 'Sparse Update of a Pay Instruction',
        description: 'Patches the specified pay instruction with the supplied values',
        operationId: 'PatchPayInstruction',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId/Tag/:TagId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetTagFromPayInstructionParams,
      headers: EmployerModel.GetTagFromPayInstructionHeaders,
      response: {
        200: 'Tag',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging'],
        summary: 'Get pay instruction tag',
        description: 'Gets the tag from the pay instruction',
        operationId: 'GetTagFromPayInstruction',
      },
    },
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId/Tag/:TagId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.PutPayInstructionTagParams,
      headers: EmployerModel.PutPayInstructionTagHeaders,
      response: {
        200: 'Tag',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging'],
        summary: 'Insert pay instruction tag',
        description: 'Inserts a new tag on the pay instruction',
        operationId: 'PutPayInstructionTag',
      },
    },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId/Tag/:TagId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.DeletePayInstructionTagParams,
      headers: EmployerModel.DeletePayInstructionTagHeaders,
      response: {
        200: t.Void(),
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging'],
        summary: 'Delete pay instruction tag',
        description: 'Deletes a tag from the pay instruction',
        operationId: 'DeletePayInstructionTag',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId/Tags',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetTagsFromPayInstructionParams,
      headers: EmployerModel.GetTagsFromPayInstructionHeaders,
      response: {
        200: 'LinkCollection',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging'],
        summary: 'Get all tags from the pay instruction',
        description: 'Gets all the tags from the pay instruction',
        operationId: 'GetTagsFromPayInstruction',
      },
    },
  )
  .get('/Employer/:EmployerId/Employee/:EmployeeId/PayInstructions', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetPayInstructionsFromEmployeeParams,
    headers: EmployerModel.GetPayInstructionsFromEmployeeHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['PayInstruction'],
      summary: 'Gets the pay instructions from the specified employee',
      description: 'Get links to all pay instructions for the specified employee',
      operationId: 'GetPayInstructionsFromEmployee',
    },
  })
  .post(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstructions',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.PostPayInstructionParams,
      headers: EmployerModel.PostPayInstructionHeaders,
      body: 'PayInstruction',
      response: {
        201: 'Link',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['PayInstruction'],
        summary: 'Creates a new Pay Instruction',
        description: 'Creates a new pay instruction object',
        operationId: 'PostPayInstruction',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstructions/Tag/:TagId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetPayInstructionsWithTagParams,
      headers: EmployerModel.GetPayInstructionsWithTagHeaders,
      response: {
        200: 'LinkCollection',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging', 'PayInstruction'],
        summary: 'Get pay instructions with tag',
        description: 'Gets the pay instructions with the tag',
        operationId: 'GetPayInstructionsWithTag',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstructions/Tags',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetAllPayInstructionTagsParams,
      headers: EmployerModel.GetAllPayInstructionTagsHeaders,
      response: {
        200: 'LinkCollection',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging', 'PayInstruction'],
        summary: 'Get all pay instruction tags',
        description: 'Gets all the pay instruction tags',
        operationId: 'GetAllPayInstructionTags',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLine/:PayLineId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetPayLineFromEmployeeParams,
      headers: EmployerModel.GetPayLineFromEmployeeHeaders,
      response: {
        200: 'PayLine',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['PayLine'],
        summary: 'Gets the specified pay line from the employee',
        description: 'Returns the specified pay line from employee',
        operationId: 'GetPayLineFromEmployee',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLine/:PayLineId/Tag/:TagId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetTagFromPayLineParams,
      headers: EmployerModel.GetTagFromPayLineHeaders,
      response: {
        200: 'Tag',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging'],
        summary: 'Get pay line tag',
        description: 'Gets the tag from the pay line',
        operationId: 'GetTagFromPayLine',
      },
    },
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLine/:PayLineId/Tag/:TagId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.PutPayLineTagParams,
      headers: EmployerModel.PutPayLineTagHeaders,
      response: {
        200: 'Tag',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging'],
        summary: 'Insert pay line tag',
        description: 'Inserts a new tag on the pay line',
        operationId: 'PutPayLineTag',
      },
    },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLine/:PayLineId/Tag/:TagId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.DeletePayLineTagParams,
      headers: EmployerModel.DeletePayLineTagHeaders,
      response: {
        200: t.Void(),
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging'],
        summary: 'Delete pay line tag',
        description: 'Deletes a tag from the pay line',
        operationId: 'DeletePayLineTag',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLine/:PayLineId/Tags',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetTagsFromPayLineParams,
      headers: EmployerModel.GetTagsFromPayLineHeaders,
      response: {
        200: 'LinkCollection',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging'],
        summary: 'Get all tags from the pay line',
        description: 'Gets all the tags from the pay line',
        operationId: 'GetTagsFromPayLine',
      },
    },
  )
  .get('/Employer/:EmployerId/Employee/:EmployeeId/PayLines', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetPayLinesFromEmployeeParams,
    headers: EmployerModel.GetPayLinesFromEmployeeHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['PayLine'],
      summary: 'Gets the pay lines from the specified employee',
      description: 'Get links to all pay lines for the specified employee',
      operationId: 'GetPayLinesFromEmployee',
    },
  })
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLines/Tag/:TagId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetPayLinesWithTagParams,
      headers: EmployerModel.GetPayLinesWithTagHeaders,
      response: {
        200: 'LinkCollection',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging', 'PayLine'],
        summary: 'Get pay lines with tag',
        description: 'Gets the pay line with the tag',
        operationId: 'GetPayLinesWithTag',
      },
    },
  )
  .get('/Employer/:EmployerId/Employee/:EmployeeId/PayLines/Tags', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetAllPayLineTagsParams,
    headers: EmployerModel.GetAllPayLineTagsHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'PayLine'],
      summary: 'Get all pay line tags',
      description: 'Gets all the pay line tags',
      operationId: 'GetAllPayLineTags',
    },
  })
  .get('/Employer/:EmployerId/Employee/:EmployeeId/PayRuns', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetPayRunsFromEmployeeParams,
    headers: EmployerModel.GetPayRunsFromEmployeeHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['PayRun', 'Employee'],
      summary: 'Gets the pay runs from the employee',
      description: 'Get links to all pay runs for the specified employee.',
      operationId: 'GetPayRunsFromEmployee',
    },
  })
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Revision/:RevisionNumber',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetEmployeeRevisionByNumberParams,
      headers: EmployerModel.GetEmployeeRevisionByNumberHeaders,
      response: {
        200: 'Employee',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Employee'],
        summary: 'Gets the employee by revision number',
        description: 'Get the employee revision matching the specified revision number',
        operationId: 'GetEmployeeRevisionByNumber',
      },
    },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/Revision/:RevisionNumber',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.DeleteEmployeeRevisionByNumberParams,
      headers: EmployerModel.DeleteEmployeeRevisionByNumberHeaders,
      response: {
        204: t.Void(),
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Employee'],
        summary: 'Delete an Employee revision matching the specified revision number.',
        description: 'Deletes the specified employee revision for the matching revision number',
        operationId: 'DeleteEmployeeRevisionByNumber',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Revision/:RevisionNumber/Summary',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetEmployeeRevisionSummaryByNumberParams,
      headers: EmployerModel.GetEmployeeRevisionSummaryByNumberHeaders,
      response: {
        200: 'EmployeeSummary',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Employee'],
        summary: 'Gets the employee summary by revision number',
        description: 'Get the employee revision summary matching the specified revision number',
        operationId: 'GetEmployeeRevisionSummaryByNumber',
      },
    },
  )
  .get('/Employer/:EmployerId/Employee/:EmployeeId/Revisions', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetEmployeeRevisionsParams,
    headers: EmployerModel.GetEmployeeRevisionsHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employee'],
      summary: 'Get all employee revisions',
      description: 'Gets links to all employee revisions',
      operationId: 'GetEmployeeRevisions',
    },
  })
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Revisions/Summary',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetEmployeeRevisionSummariesParams,
      headers: EmployerModel.GetEmployeeRevisionSummariesHeaders,
      response: {
        200: 'LinkCollection',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Employee'],
        summary: 'Get all employee revision summaries',
        description: 'Gets links to all employee revision summaries',
        operationId: 'GetEmployeeRevisionSummaries',
      },
    },
  )
  .get('/Employer/:EmployerId/Employee/:EmployeeId/Secret/:SecretId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetEmployeeSecretParams,
    headers: EmployerModel.GetEmployeeSecretHeaders,
    response: {
      200: 'EmployeeSecret',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employee'],
      summary: 'Get employee secret',
      description: 'Get the public visible employee secret object',
      operationId: 'GetEmployeeSecret',
    },
  })
  .put('/Employer/:EmployerId/Employee/:EmployeeId/Secret/:SecretId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.PutEmployeeSecretParams,
    headers: EmployerModel.PutEmployeeSecretHeaders,
    response: {
      201: 'EmployeeSecret',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employee'],
      summary: 'Create a new employee secret',
      description: 'Create / update an employee secret at the given resource location',
      operationId: 'PutEmployeeSecret',
    },
  })
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/Secret/:SecretId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.DeleteEmployeeSecretParams,
      headers: EmployerModel.DeleteEmployeeSecretHeaders,
      response: {
        204: t.Void(),
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Employee'],
        summary: 'Deletes employee secret',
        description: 'Deletes an employee secret from the given resource location',
        operationId: 'DeleteEmployeeSecret',
      },
    },
  )
  .get('/Employer/:EmployerId/Employee/:EmployeeId/Secrets', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetEmployeeSecretsParams,
    headers: EmployerModel.GetEmployeeSecretsHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employee'],
      summary: 'Get all employee secret links',
      description: 'Get all the employee secret links',
      operationId: 'GetEmployeeSecrets',
    },
  })
  .post('/Employer/:EmployerId/Employee/:EmployeeId/Secrets', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.PostEmployeeSecretParams,
    headers: EmployerModel.PostEmployeeSecretHeaders,
    response: {
      201: 'Link',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employee'],
      summary: 'Create a new employee secret',
      description: 'Create new employee secret using auto generated resource location key',
      operationId: 'PostEmployeeSecret',
    },
  })
  .get('/Employer/:EmployerId/Employee/:EmployeeId/Summary', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetEmployeeSummaryFromEmployerParams,
    headers: EmployerModel.GetEmployeeSummaryFromEmployerHeaders,
    response: {
      200: 'EmployeeSummary',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employee'],
      summary: 'Get employee summary from employer',
      description: 'Gets the specified employee summary data from employer by employee code.',
      operationId: 'GetEmployeeSummaryFromEmployer',
    },
  })
  .get('/Employer/:EmployerId/Employee/:EmployeeId/Tag/:TagId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetTagFromEmployeeParams,
    headers: EmployerModel.GetTagFromEmployeeHeaders,
    response: {
      200: 'Tag',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging'],
      summary: 'Get employee tag',
      description: 'Gets the tag from the employee',
      operationId: 'GetTagFromEmployee',
    },
  })
  .put('/Employer/:EmployerId/Employee/:EmployeeId/Tag/:TagId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.PutEmployeeTagParams,
    headers: EmployerModel.PutEmployeeTagHeaders,
    response: {
      200: 'Tag',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging'],
      summary: 'Insert employee tag',
      description: 'Inserts a new tag on the employee',
      operationId: 'PutEmployeeTag',
    },
  })
  .delete('/Employer/:EmployerId/Employee/:EmployeeId/Tag/:TagId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.DeleteEmployeeTagParams,
    headers: EmployerModel.DeleteEmployeeTagHeaders,
    response: {
      200: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging'],
      summary: 'Delete employee tag',
      description: 'Deletes a tag from the employee',
      operationId: 'DeleteEmployeeTag',
    },
  })
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Tag/:TagId/:EffectiveDate',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetTagFromEmployeeRevisionParams,
      headers: EmployerModel.GetTagFromEmployeeRevisionHeaders,
      response: {
        200: 'Tag',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging'],
        summary: 'Get employee revision tag',
        description: 'Gets the tag from the employee revision',
        operationId: 'GetTagFromEmployeeRevision',
      },
    },
  )
  .get('/Employer/:EmployerId/Employee/:EmployeeId/Tags', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetTagsFromEmployeeParams,
    headers: EmployerModel.GetTagsFromEmployeeHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging'],
      summary: 'Get all employee tags',
      description: 'Gets all the tags from the employee',
      operationId: 'GetTagsFromEmployee',
    },
  })
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Tags/:EffectiveDate',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetTagsFromEmployeeRevisionParams,
      headers: EmployerModel.GetTagsFromEmployeeRevisionHeaders,
      response: {
        200: 'LinkCollection',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging'],
        summary: 'Get all employee revision tags',
        description: 'Gets all the tags from the employee revision',
        operationId: 'GetTagsFromEmployeeRevision',
      },
    },
  )
  .get('/Employer/:EmployerId/Employee/:EmployeeId/:EffectiveDate', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetEmployeeByEffectiveDateParams,
    headers: EmployerModel.GetEmployeeByEffectiveDateHeaders,
    response: {
      200: 'Employee',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employee'],
      summary: 'Get employee by effective date.',
      description: "Returns the employee's state at the specified effective date.",
      operationId: 'GetEmployeeByEffectiveDate',
    },
  })
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/:EffectiveDate',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.DeleteEmployeeRevisionParams,
      headers: EmployerModel.DeleteEmployeeRevisionHeaders,
      response: {
        204: t.Void(),
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Employee'],
        summary: 'Delete an Employee revision matching the specified revision date.',
        description: 'Deletes the specified employee revision for the matching revision date',
        operationId: 'DeleteEmployeeRevision',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/:EffectiveDate/Summary',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetEmployeeSummaryByEffectiveDateParams,
      headers: EmployerModel.GetEmployeeSummaryByEffectiveDateHeaders,
      response: {
        200: 'EmployeeSummary',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Employee'],
        summary: 'Get employee summary by effective date.',
        description: 'Gets the employee summary for the specified effective date.',
        operationId: 'GetEmployeeSummaryByEffectiveDate',
      },
    },
  )
  .get('/Employer/:EmployerId/Employees', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetEmployeesFromEmployerParams,
    headers: EmployerModel.GetEmployeesFromEmployerHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employee'],
      summary: 'Get employees from employer.',
      description: 'Get links to all employees for the specified employer.',
      operationId: 'GetEmployeesFromEmployer',
    },
  })
  .post('/Employer/:EmployerId/Employees', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.PostEmployeeIntoEmployerParams,
    headers: EmployerModel.PostEmployeeIntoEmployerHeaders,
    body: 'Employee',
    response: {
      201: 'Link',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employee'],
      summary: 'Create a new Employee',
      description: 'Create a new employee object',
      operationId: 'PostEmployeeIntoEmployer',
    },
  })
  .get('/Employer/:EmployerId/Employees/Summary', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetEmployeeSummariesFromEmployerParams,
    headers: EmployerModel.GetEmployeeSummariesFromEmployerHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employee'],
      summary: 'Get employee summaries from employer.',
      description: 'Get links to all employee summaries for the specified employer.',
      operationId: 'GetEmployeeSummariesFromEmployer',
    },
  })
  .get('/Employer/:EmployerId/Employees/Tag/:TagId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetEmployeesWithTagParams,
    headers: EmployerModel.GetEmployeesWithTagHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'Employee'],
      summary: 'Get employees with tag',
      description: 'Gets the employees with the tag',
      operationId: 'GetEmployeesWithTag',
    },
  })
  .get('/Employer/:EmployerId/Employees/Tags', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetAllEmployeeTagsParams,
    headers: EmployerModel.GetAllEmployeeTagsHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'Employee'],
      summary: 'Get all employee tags',
      description: 'Gets all the employee tags',
      operationId: 'GetAllEmployeeTags',
    },
  })
  .get('/Employer/:EmployerId/Employees/:EffectiveDate', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetEmployeesByEffectiveDateParams,
    headers: EmployerModel.GetEmployeesByEffectiveDateHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employee'],
      summary: 'Get employees from employer at a given effective date.',
      description: 'Get links to all employees for the employer on specified effective date.',
      operationId: 'GetEmployeesByEffectiveDate',
    },
  })
  .get('/Employer/:EmployerId/Employees/:EffectiveDate/Summary', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetEmployeeSummariesByEffectiveDateParams,
    headers: EmployerModel.GetEmployeeSummariesByEffectiveDateHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employee'],
      summary: 'Get employee summaries from employer at a given effective date.',
      description:
        'Get links to all employee summaries for the employer on specified effective date.',
      operationId: 'GetEmployeeSummariesByEffectiveDate',
    },
  })
  .get('/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetHolidaySchemeFromEmployerParams,
    headers: EmployerModel.GetHolidaySchemeFromEmployerHeaders,
    response: {
      200: 'HolidayScheme',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['HolidayScheme'],
      summary: 'Get holiday scheme from employer',
      description: 'Gets the specified holiday scheme from employer.',
      operationId: 'GetHolidaySchemeFromEmployer',
    },
  })
  .put('/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.PutHolidaySchemeIntoEmployerParams,
    headers: EmployerModel.PutHolidaySchemeIntoEmployerHeaders,
    body: 'HolidayScheme',
    response: {
      200: 'HolidayScheme',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['HolidayScheme'],
      summary: 'Updates the holiday scheme',
      description: 'Updates the existing specified holiday scheme object',
      operationId: 'PutHolidaySchemeIntoEmployer',
    },
  })
  .delete('/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.DeleteHolidaySchemeParams,
    headers: EmployerModel.DeleteHolidaySchemeHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['HolidayScheme'],
      summary: 'Delete an holiday scheme',
      description: 'Delete the specified holiday scheme',
      operationId: 'DeleteHolidayScheme',
    },
  })
  .patch(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.PatchHolidaySchemeParams,
      headers: EmployerModel.PatchHolidaySchemeHeaders,
      body: 'HolidayScheme',
      response: {
        200: 'HolidayScheme',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['HolidayScheme'],
        summary: 'Patches the holiday scheme',
        description: 'Patches the specified holiday scheme with the supplied values',
        operationId: 'PatchHolidayScheme',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Revision/:RevisionNumber',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetHolidaySchemeRevisionByNumberParams,
      headers: EmployerModel.GetHolidaySchemeRevisionByNumberHeaders,
      response: {
        200: 'HolidayScheme',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['HolidayScheme'],
        summary: 'Gets the holiday scheme revision by revision number',
        description: 'Get the holiday scheme revision matching the specified revision number',
        operationId: 'GetHolidaySchemeRevisionByNumber',
      },
    },
  )
  .delete(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Revision/:RevisionNumber',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.DeleteHolidaySchemeRevisionByNumberParams,
      headers: EmployerModel.DeleteHolidaySchemeRevisionByNumberHeaders,
      response: {
        204: t.Void(),
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['HolidayScheme'],
        summary: 'Delete an HolidayScheme revision matching the specified revision number.',
        description:
          'Deletes the specified holiday scheme revision for the matching revision number',
        operationId: 'DeleteHolidaySchemeRevisionByNumber',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Revisions',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetHolidaySchemeRevisionsParams,
      headers: EmployerModel.GetHolidaySchemeRevisionsHeaders,
      response: {
        200: 'LinkCollection',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['HolidayScheme'],
        summary: 'Get all holiday scheme revisions',
        description: 'Gets links to all the holiday scheme revisions',
        operationId: 'GetHolidaySchemeRevisions',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tag/:TagId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetTagFromHolidaySchemeParams,
      headers: EmployerModel.GetTagFromHolidaySchemeHeaders,
      response: {
        200: 'Tag',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging', 'HolidayScheme'],
        summary: 'Get holiday scheme tag',
        description: 'Gets the tag from the holiday scheme',
        operationId: 'GetTagFromHolidayScheme',
      },
    },
  )
  .put(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tag/:TagId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.PutHolidaySchemeTagParams,
      headers: EmployerModel.PutHolidaySchemeTagHeaders,
      response: {
        200: 'Tag',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging', 'HolidayScheme'],
        summary: 'Insert holiday scheme tag',
        description: 'Inserts a new tag on the holiday scheme',
        operationId: 'PutHolidaySchemeTag',
      },
    },
  )
  .delete(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tag/:TagId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.DeleteHolidaySchemeTagParams,
      headers: EmployerModel.DeleteHolidaySchemeTagHeaders,
      response: {
        200: t.Void(),
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging', 'HolidayScheme'],
        summary: 'Delete holiday scheme tag',
        description: 'Deletes a tag from the holiday scheme',
        operationId: 'DeleteHolidaySchemeTag',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tag/:TagId/:EffectiveDate',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetTagFromHolidaySchemeRevisionParams,
      headers: EmployerModel.GetTagFromHolidaySchemeRevisionHeaders,
      response: {
        200: 'Tag',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging', 'HolidayScheme'],
        summary: 'Get holiday scheme revision tag',
        description: 'Gets the tag from the holiday scheme revision',
        operationId: 'GetTagFromHolidaySchemeRevision',
      },
    },
  )
  .get('/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tags', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetTagsFromHolidaySchemeParams,
    headers: EmployerModel.GetTagsFromHolidaySchemeHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'HolidayScheme'],
      summary: 'Get all tags from the holiday scheme',
      description: 'Gets all the tags from the holiday scheme',
      operationId: 'GetTagsFromHolidayScheme',
    },
  })
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tags/:EffectiveDate',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetTagsFromHolidaySchemeRevisionParams,
      headers: EmployerModel.GetTagsFromHolidaySchemeRevisionHeaders,
      response: {
        200: 'LinkCollection',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging', 'HolidayScheme'],
        summary: 'Get all holiday scheme revision tags',
        description: 'Gets all the tags from the holiday scheme revision',
        operationId: 'GetTagsFromHolidaySchemeRevision',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/:EffectiveDate',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetHolidaySchemeByEffectiveDateParams,
      headers: EmployerModel.GetHolidaySchemeByEffectiveDateHeaders,
      response: {
        200: 'HolidayScheme',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['HolidayScheme'],
        summary: 'Get holiday scheme by effective date.',
        description: "Returns the holiday scheme's state at the specified effective date.",
        operationId: 'GetHolidaySchemeByEffectiveDate',
      },
    },
  )
  .delete(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/:EffectiveDate',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.DeleteHolidaySchemeRevisionParams,
      headers: EmployerModel.DeleteHolidaySchemeRevisionHeaders,
      response: {
        204: t.Void(),
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['HolidayScheme'],
        summary: 'Delete an holiday scheme revision matching the specified revision date.',
        description: 'Deletes the specified holiday scheme revision for the matching revision date',
        operationId: 'DeleteHolidaySchemeRevision',
      },
    },
  )
  .get('/Employer/:EmployerId/HolidaySchemes', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetHolidaySchemesFromEmployerParams,
    headers: EmployerModel.GetHolidaySchemesFromEmployerHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['HolidayScheme'],
      summary: 'Get holiday schemes from employer.',
      description: 'Get links to all holiday schemes for the specified employer.',
      operationId: 'GetHolidaySchemesFromEmployer',
    },
  })
  .post('/Employer/:EmployerId/HolidaySchemes', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.PostHolidaySchemeIntoEmployerParams,
    headers: EmployerModel.PostHolidaySchemeIntoEmployerHeaders,
    body: 'HolidayScheme',
    response: {
      201: 'Link',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['HolidayScheme'],
      summary: 'Create a new holiday scheme',
      description: 'Create a new holiday scheme object',
      operationId: 'PostHolidaySchemeIntoEmployer',
    },
  })
  .get('/Employer/:EmployerId/HolidaySchemes/Tag/:TagId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetHolidaySchemesWithTagParams,
    headers: EmployerModel.GetHolidaySchemesWithTagHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'HolidayScheme'],
      summary: 'Get holiday schemes with tag',
      description: 'Gets the holiday scheme with the tag',
      operationId: 'GetHolidaySchemesWithTag',
    },
  })
  .get('/Employer/:EmployerId/HolidaySchemes/Tags', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetAllHolidaySchemeTagsParams,
    headers: EmployerModel.GetAllHolidaySchemeTagsHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'HolidayScheme'],
      summary: 'Get all holiday scheme tags',
      description: 'Gets all the holiday scheme tags',
      operationId: 'GetAllHolidaySchemeTags',
    },
  })
  .get('/Employer/:EmployerId/HolidaySchemes/:EffectiveDate', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetHolidaySchemesByEffectiveDateParams,
    headers: EmployerModel.GetHolidaySchemesByEffectiveDateHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['HolidayScheme'],
      summary: 'Get holiday schemes from employer at a given effective date.',
      description: 'Get links to all holiday schemes for the employer on specified effective date.',
      operationId: 'GetHolidaySchemesByEffectiveDate',
    },
  })
  .get(
    '/Employer/:EmployerId/JournalInstruction/:JournalInstructionId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetJournalInstructionFromEmployerParams,
      headers: EmployerModel.GetJournalInstructionFromEmployerHeaders,
      response: {
        200: 'JournalInstruction',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Journals'],
        summary: 'Gets the specified journal instruction from the employer',
        description: 'Returns the specified journal instruction from employer',
        operationId: 'GetJournalInstructionFromEmployer',
      },
    },
  )
  .put(
    '/Employer/:EmployerId/JournalInstruction/:JournalInstructionId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.PutJournalInstructionParams,
      headers: EmployerModel.PutJournalInstructionHeaders,
      response: {
        200: 'JournalInstruction',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Journals'],
        summary: 'Update a Journal Instruction',
        description: 'Updates the existing specified Journal instruction object',
        operationId: 'PutJournalInstruction',
      },
    },
  )
  .delete(
    '/Employer/:EmployerId/JournalInstruction/:JournalInstructionId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.DeleteJournalInstructionParams,
      headers: EmployerModel.DeleteJournalInstructionHeaders,
      response: {
        204: t.Void(),
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Journals'],
        summary: 'Deletes a Journal instruction',
        description: 'Delete the specified Journal instruction',
        operationId: 'DeleteJournalInstruction',
      },
    },
  )
  .get('/Employer/:EmployerId/JournalInstructions', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetJournalInstructionsFromEmployerParams,
    headers: EmployerModel.GetJournalInstructionsFromEmployerHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Journals'],
      summary: 'Gets the Journal instructions from the specified employer',
      description: 'Get links to all journal instructions for the specified employer',
      operationId: 'GetJournalInstructionsFromEmployer',
    },
  })
  .post('/Employer/:EmployerId/JournalInstructions', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.PostJournalInstructionParams,
    headers: EmployerModel.PostJournalInstructionHeaders,
    response: {
      201: 'Link',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Journals'],
      summary: 'Creates a new Journal Instruction',
      description: 'Creates a new Journal instruction object',
      operationId: 'PostJournalInstruction',
    },
  })
  .get('/Employer/:EmployerId/JournalLine/:JournalLineId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetJournalLineFromEmployerParams,
    headers: EmployerModel.GetJournalLineFromEmployerHeaders,
    response: {
      200: 'JournalLine',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Journals'],
      summary: 'Gets the specified journal Line from the employer',
      description: 'Returns the specified journal Line from employer',
      operationId: 'GetJournalLineFromEmployer',
    },
  })
  .get('/Employer/:EmployerId/JournalLine/:JournalLineId/Tag/:TagId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetTagFromJournalLineParams,
    headers: EmployerModel.GetTagFromJournalLineHeaders,
    response: {
      200: 'Tag',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'JournalLine'],
      summary: 'Get journal line tag',
      description: 'Gets a tag from the journal line',
      operationId: 'GetTagFromJournalLine',
    },
  })
  .put('/Employer/:EmployerId/JournalLine/:JournalLineId/Tag/:TagId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.PutJournalLineTagParams,
    headers: EmployerModel.PutJournalLineTagHeaders,
    response: {
      200: 'Tag',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'JournalLine'],
      summary: 'Insert journal line tag',
      description: 'Inserts a tag on the journal line',
      operationId: 'PutJournalLineTag',
    },
  })
  .delete(
    '/Employer/:EmployerId/JournalLine/:JournalLineId/Tag/:TagId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.DeleteJournalLineTagParams,
      headers: EmployerModel.DeleteJournalLineTagHeaders,
      response: {
        200: t.Void(),
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging', 'JournalLine'],
        summary: 'Delete journal line tag',
        description: 'Deletes a tag from the journal line',
        operationId: 'DeleteJournalLineTag',
      },
    },
  )
  .get('/Employer/:EmployerId/JournalLine/:JournalLineId/Tags', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetTagsFromJournalLineParams,
    headers: EmployerModel.GetTagsFromJournalLineHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'JournalLine'],
      summary: 'Get tags from journal line',
      description: 'Gets all tags from the journal line',
      operationId: 'GetTagsFromJournalLine',
    },
  })
  .get('/Employer/:EmployerId/JournalLines', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetJournalLinesFromEmployerParams,
    headers: EmployerModel.GetJournalLinesFromEmployerHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Journals'],
      summary: 'Gets the Journal Lines from the specified employer',
      description: 'Get links to all journal Lines for the specified employer',
      operationId: 'GetJournalLinesFromEmployer',
    },
  })
  .get('/Employer/:EmployerId/JournalLines/Tag/:TagId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetAllJournalLinesWithTagParams,
    headers: EmployerModel.GetAllJournalLinesWithTagHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'JournalLine'],
      summary: 'Get links to tagged journal lines',
      description: 'Gets the journal lines with the specified tag',
      operationId: 'GetAllJournalLinesWithTag',
    },
  })
  .get('/Employer/:EmployerId/JournalLines/Tags', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetAllJournalLineTagsParams,
    headers: EmployerModel.GetAllJournalLineTagsHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'JournalLine'],
      summary: 'Get all journal line tags',
      description: 'Gets all the journal line tags',
      operationId: 'GetAllJournalLineTags',
    },
  })
  .get('/Employer/:EmployerId/NominalCode/:NominalCodeId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetNominalCodeFromEmployerParams,
    headers: EmployerModel.GetNominalCodeFromEmployerHeaders,
    response: {
      200: 'NominalCode',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['NominalCode'],
      summary: 'Gets the nominal code',
      description: 'Gets the nominal code',
      operationId: 'GetNominalCodeFromEmployer',
    },
  })
  .put('/Employer/:EmployerId/NominalCode/:NominalCodeId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.PutNominalCodeParams,
    headers: EmployerModel.PutNominalCodeHeaders,
    body: 'NominalCode',
    response: {
      201: 'NominalCode',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['NominalCode'],
      summary: 'Insert nominal code',
      description: 'Inserts a new nominal code at the specified resource location',
      operationId: 'PutNominalCode',
    },
  })
  .delete('/Employer/:EmployerId/NominalCode/:NominalCodeId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.DeleteNominalCodeParams,
    headers: EmployerModel.DeleteNominalCodeHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['NominalCode'],
      summary: 'Deletes the nominal codes',
      description: 'Deletes the nominal code',
      operationId: 'DeleteNominalCode',
    },
  })
  .get('/Employer/:EmployerId/NominalCode/:NominalCodeId/PayCodes', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetPayCodesFromNominalCodeParams,
    headers: EmployerModel.GetPayCodesFromNominalCodeHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['PayCode'],
      summary: 'Gets the pay codes by nominal code',
      description: 'Get the pay codes that share the specified nominal code',
      operationId: 'GetPayCodesFromNominalCode',
    },
  })
  .get('/Employer/:EmployerId/NominalCodes', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetNominalCodesFromEmployerParams,
    headers: EmployerModel.GetNominalCodesFromEmployerHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['NominalCode'],
      summary: 'Gets the nominal codes',
      description: 'Gets the nominal code links',
      operationId: 'GetNominalCodesFromEmployer',
    },
  })
  .post('/Employer/:EmployerId/NominalCodes', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.PostNominalCodeParams,
    headers: EmployerModel.PostNominalCodeHeaders,
    body: 'NominalCode',
    response: {
      201: 'Link',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['NominalCode'],
      summary: 'Insert nominal code',
      description: 'Inserts a new nominal code',
      operationId: 'PostNominalCode',
    },
  })
  .get('/Employer/:EmployerId/PayCode/:PayCodeId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetPayCodeFromEmployerParams,
    headers: EmployerModel.GetPayCodeFromEmployerHeaders,
    response: {
      200: 'PayCode',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['PayCode'],
      summary: 'Gets the specified pay code from the employer',
      description: 'Returns the specified pay code from the employer',
      operationId: 'GetPayCodeFromEmployer',
    },
  })
  .put('/Employer/:EmployerId/PayCode/:PayCodeId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.PutPayCodeParams,
    headers: EmployerModel.PutPayCodeHeaders,
    body: 'PayCode',
    response: {
      200: 'PayCode',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['PayCode'],
      summary: 'Updates a pay code',
      description: 'Updates the existing specified pay code object',
      operationId: 'PutPayCode',
    },
  })
  .delete('/Employer/:EmployerId/PayCode/:PayCodeId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.DeletePayCodeParams,
    headers: EmployerModel.DeletePayCodeHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['PayCode'],
      summary: 'Deletes a pay code',
      description: 'Delete the specified pay code',
      operationId: 'DeletePayCode',
    },
  })
  .patch('/Employer/:EmployerId/PayCode/:PayCodeId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.PatchPayCodeParams,
    headers: EmployerModel.PatchPayCodeHeaders,
    body: 'PayCode',
    response: {
      200: 'PayCode',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['PayCode'],
      summary: 'Patches the pay code',
      description: 'Patches the specified pay code object with the supplied values',
      operationId: 'PatchPayCode',
    },
  })
  .get(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Revision/:RevisionNumber',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetPayCodeRevisionByNumberParams,
      headers: EmployerModel.GetPayCodeRevisionByNumberHeaders,
      response: {
        200: 'PayCode',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['PayCode'],
        summary: 'Gets the pay code by revision number',
        description: 'Get the pay code revision matching the specified revision number',
        operationId: 'GetPayCodeRevisionByNumber',
      },
    },
  )
  .delete(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Revision/:RevisionNumber',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.DeletePayCodeRevisionByNumberParams,
      headers: EmployerModel.DeletePayCodeRevisionByNumberHeaders,
      response: {
        204: t.Void(),
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['PayCode'],
        summary: 'Delete an PayCode revision matching the specified revision number.',
        description: 'Deletes the specified pay code revision for the matching revision number',
        operationId: 'DeletePayCodeRevisionByNumber',
      },
    },
  )
  .get('/Employer/:EmployerId/PayCode/:PayCodeId/Revisions', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetPayCodeRevisionsParams,
    headers: EmployerModel.GetPayCodeRevisionsHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['PayCode'],
      summary: 'Get all revisions of the Pay Code',
      description: 'Returns links to all revisions of the pay code',
      operationId: 'GetPayCodeRevisions',
    },
  })
  .get('/Employer/:EmployerId/PayCode/:PayCodeId/Tag/:TagId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetTagFromPayCodeParams,
    headers: EmployerModel.GetTagFromPayCodeHeaders,
    response: {
      200: 'Tag',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging'],
      summary: 'Get pay code tag',
      description: 'Gets the tag from the pay code',
      operationId: 'GetTagFromPayCode',
    },
  })
  .put('/Employer/:EmployerId/PayCode/:PayCodeId/Tag/:TagId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.PutPayCodeTagParams,
    headers: EmployerModel.PutPayCodeTagHeaders,
    response: {
      200: 'Tag',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging'],
      summary: 'Insert pay code tag',
      description: 'Inserts a new tag on the pay code',
      operationId: 'PutPayCodeTag',
    },
  })
  .delete('/Employer/:EmployerId/PayCode/:PayCodeId/Tag/:TagId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.DeletePayCodeTagParams,
    headers: EmployerModel.DeletePayCodeTagHeaders,
    response: {
      200: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging'],
      summary: 'Delete pay code tag',
      description: 'Deletes a tag from the pay code',
      operationId: 'DeletePayCodeTag',
    },
  })
  .get('/Employer/:EmployerId/PayCode/:PayCodeId/Tags', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetTagsFromPayCodeParams,
    headers: EmployerModel.GetTagsFromPayCodeHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging'],
      summary: 'Get all pay code tags',
      description: 'Gets all the tags from the pay code',
      operationId: 'GetTagsFromPayCode',
    },
  })
  .get('/Employer/:EmployerId/PayCode/:PayCodeId/:EffectiveDate', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetPayCodeByEffectiveDateParams,
    headers: EmployerModel.GetPayCodeByEffectiveDateHeaders,
    response: {
      200: 'PayCode',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['PayCode'],
      summary: 'Gets pay code for specified date',
      description: 'Gets the pay code revision for the specified effective date',
      operationId: 'GetPayCodeByEffectiveDate',
    },
  })
  .delete('/Employer/:EmployerId/PayCode/:PayCodeId/:EffectiveDate', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.DeletePayCodeRevisionParams,
    headers: EmployerModel.DeletePayCodeRevisionHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['PayCode'],
      summary: 'Deletes a pay code revision',
      description: 'Delete the pay code revision for the specified date',
      operationId: 'DeletePayCodeRevision',
    },
  })
  .get('/Employer/:EmployerId/PayCodes', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetPayCodesFromEmployerParams,
    headers: EmployerModel.GetPayCodesFromEmployerHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['PayCode'],
      summary: 'Gets the pay codes from the employer',
      description: 'Get links to all the pay codes for the specified employer',
      operationId: 'GetPayCodesFromEmployer',
    },
  })
  .post('/Employer/:EmployerId/PayCodes', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.PostPayCodeParams,
    headers: EmployerModel.PostPayCodeHeaders,
    body: 'PayCode',
    response: {
      201: 'Link',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['PayCode'],
      summary: 'Create a new pay code',
      description: 'Create a new pay code object',
      operationId: 'PostPayCode',
    },
  })
  .get('/Employer/:EmployerId/PayCodes/Tag/:TagId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetPayCodesWithTagParams,
    headers: EmployerModel.GetPayCodesWithTagHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'PayCode'],
      summary: 'Get pay codes with tag',
      description: 'Gets the pay codes with the tag',
      operationId: 'GetPayCodesWithTag',
    },
  })
  .get('/Employer/:EmployerId/PayCodes/Tags', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetAllPayCodeTagsParams,
    headers: EmployerModel.GetAllPayCodeTagsHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'PayCode'],
      summary: 'Get all pay code tags',
      description: 'Gets all the pay code tags',
      operationId: 'GetAllPayCodeTags',
    },
  })
  .get('/Employer/:EmployerId/PayCodes/:EffectiveDate', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetPayCodesByEffectiveDateParams,
    headers: EmployerModel.GetPayCodesByEffectiveDateHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['PayCode'],
      summary: 'Gets all pay codes for specified date',
      description: 'Gets the effective pay code revision for the specified date',
      operationId: 'GetPayCodesByEffectiveDate',
    },
  })
  .get('/Employer/:EmployerId/PaySchedule/:PayScheduleId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetPayScheduleFromEmployerParams,
    headers: EmployerModel.GetPayScheduleFromEmployerHeaders,
    response: {
      200: 'PaySchedule',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['PaySchedule'],
      summary: 'Gets the specified pay schedule from the employer',
      description: 'Returns the specified pay schedule object from employer',
      operationId: 'GetPayScheduleFromEmployer',
    },
  })
  .put('/Employer/:EmployerId/PaySchedule/:PayScheduleId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.PutPayScheduleParams,
    headers: EmployerModel.PutPayScheduleHeaders,
    body: 'PaySchedule',
    response: {
      200: 'PaySchedule',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['PaySchedule'],
      summary: 'Updates a pay schedule',
      description: 'Updates the existing specified pay schedule object',
      operationId: 'PutPaySchedule',
    },
  })
  .delete('/Employer/:EmployerId/PaySchedule/:PayScheduleId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.DeletePayScheduleParams,
    headers: EmployerModel.DeletePayScheduleHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['PaySchedule'],
      summary: 'Deletes a pay schedule',
      description: 'Delete the specified pay schedule',
      operationId: 'DeletePaySchedule',
    },
  })
  .get('/Employer/:EmployerId/PaySchedule/:PayScheduleId/Employees', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetEmployeesFromPayScheduleParams,
    headers: EmployerModel.GetEmployeesFromPayScheduleHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employee', 'PaySchedule'],
      summary: 'Get all employees revisions from a pay schedule.',
      description:
        'Gets links to all employee revisions that have ever existed in the specified pay schedule.',
      operationId: 'GetEmployeesFromPaySchedule',
    },
  })
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/Employees/:EffectiveDate',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetEmployeesFromPayScheduleOnEffectiveDateParams,
      headers: EmployerModel.GetEmployeesFromPayScheduleOnEffectiveDateHeaders,
      response: {
        200: 'LinkCollection',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Employee', 'PaySchedule'],
        summary: 'Get employees from a pay schedule on effective date.',
        description:
          'Gets links to all employee revisions in the specified pay schedule for the given effective date.',
        operationId: 'GetEmployeesFromPayScheduleOnEffectiveDate',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetPayRunFromPayScheduleParams,
      headers: EmployerModel.GetPayRunFromPayScheduleHeaders,
      response: {
        200: 'PayRun',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['PayRun', 'PaySchedule'],
        summary: 'Gets the pay run from the pay schedule',
        description: 'Returns the pay run from the pay schedule',
        operationId: 'GetPayRunFromPaySchedule',
      },
    },
  )
  .delete(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.DeletePayRunParams,
      headers: EmployerModel.DeletePayRunHeaders,
      response: {
        204: t.Void(),
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['PayRun'],
        summary: 'Deletes a pay run',
        description: 'Delete the specified pay run',
        operationId: 'DeletePayRun',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/AEAssessments',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetAEAssessmentsFromPayRunParams,
      headers: EmployerModel.GetAEAssessmentsFromPayRunHeaders,
      response: {
        200: 'LinkCollection',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['AEAssessment', 'PayRun'],
        summary: 'Get the auto enrolment assessments',
        description: 'Gets all auto enrolment assessments from the specified pay run',
        operationId: 'GetAEAssessmentsFromPayRun',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Commentaries',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetCommentariesFromPayRunParams,
      headers: EmployerModel.GetCommentariesFromPayRunHeaders,
      response: {
        200: 'LinkCollection',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['PayRun'],
        summary: 'Get links to all commentaries for the specified pay run',
        description: 'Get links to all commentaries for the specified pay run.',
        operationId: 'GetCommentariesFromPayRun',
      },
    },
  )
  .delete(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Employee/:EmployeeId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.DeletePayRunEmployeeParams,
      headers: EmployerModel.DeletePayRunEmployeeHeaders,
      response: {
        204: t.Void(),
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['PayRun'],
        summary: 'Deletes a pay run employee',
        description: 'Delete pay run results for a single employee',
        operationId: 'DeletePayRunEmployee',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Employee/:EmployeeId/Commentary',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetCommentaryFromPayRunByEmployeeParams,
      headers: EmployerModel.GetCommentaryFromPayRunByEmployeeHeaders,
      response: {
        200: 'Commentary',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Employee', 'PayRun'],
        summary: 'Get commentary from payrun by specified employee.',
        description: 'Get commentary from payrun by specified employee.',
        operationId: 'GetCommentaryFromPayRunByEmployee',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Employees',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetEmployeesFromPayRunParams,
      headers: EmployerModel.GetEmployeesFromPayRunHeaders,
      response: {
        200: 'LinkCollection',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Employee', 'PayRun'],
        summary: 'Get employees from the pay run',
        description: 'Gets links to all employees included in the specified pay run.',
        operationId: 'GetEmployeesFromPayRun',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/JournalLines',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetJournalLinesFromPayRunParams,
      headers: EmployerModel.GetJournalLinesFromPayRunHeaders,
      response: {
        200: 'LinkCollection',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Journals'],
        summary: 'Gets the journal Lines from the specified pay run',
        description: 'Get links to all journal lines for the specified pay run',
        operationId: 'GetJournalLinesFromPayRun',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/PayLines',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetPayLinesFromPayRunParams,
      headers: EmployerModel.GetPayLinesFromPayRunHeaders,
      response: {
        200: 'LinkCollection',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['PayLine'],
        summary: 'Gets the pay lines from the specified pay run',
        description: 'Get links to all pay lines for the specified pay run',
        operationId: 'GetPayLinesFromPayRun',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/ReportLines',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetReportLinesFromPayRunParams,
      headers: EmployerModel.GetReportLinesFromPayRunHeaders,
      response: {
        200: 'LinkCollection',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['ReportLine', 'PayRun'],
        summary: 'Gets the report lines from the specified pay run',
        description: 'Returns all report lines associated with the specified pay run',
        operationId: 'GetReportLinesFromPayRun',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Tag/:TagId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetTagFromPayRunParams,
      headers: EmployerModel.GetTagFromPayRunHeaders,
      response: {
        200: 'Tag',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging'],
        summary: 'Get pay run tag',
        description: 'Gets the tag from the pay run',
        operationId: 'GetTagFromPayRun',
      },
    },
  )
  .put(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Tag/:TagId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.PutPayRunTagParams,
      headers: EmployerModel.PutPayRunTagHeaders,
      response: {
        200: 'Tag',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging'],
        summary: 'Insert pay run tag',
        description: 'Inserts a new tag on the pay run',
        operationId: 'PutPayRunTag',
      },
    },
  )
  .delete(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Tag/:TagId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.DeletePayRunTagParams,
      headers: EmployerModel.DeletePayRunTagHeaders,
      response: {
        200: t.Void(),
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging'],
        summary: 'Delete pay run tag',
        description: 'Deletes a tag from the pay run',
        operationId: 'DeletePayRunTag',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Tags',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetTagsFromPayRunParams,
      headers: EmployerModel.GetTagsFromPayRunHeaders,
      response: {
        200: 'LinkCollection',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging'],
        summary: 'Get all pay run tags',
        description: 'Gets all the tags from the pay run',
        operationId: 'GetTagsFromPayRun',
      },
    },
  )
  .get('/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRuns', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetPayRunsFromPayScheduleParams,
    headers: EmployerModel.GetPayRunsFromPayScheduleHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['PayRun', 'PaySchedule'],
      summary: 'Gets the pay runs from the pay schedule',
      description: 'Get links to all pay runs for the specified pay schedule',
      operationId: 'GetPayRunsFromPaySchedule',
    },
  })
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRuns/Tag/:TagId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetPayRunsWithTagParams,
      headers: EmployerModel.GetPayRunsWithTagHeaders,
      response: {
        200: 'LinkCollection',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging', 'PayRun'],
        summary: 'Get pay runs with tag',
        description: 'Gets the pay runs with the tag',
        operationId: 'GetPayRunsWithTag',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRuns/Tags',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetAllPayRunTagsParams,
      headers: EmployerModel.GetAllPayRunTagsHeaders,
      response: {
        200: 'LinkCollection',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging', 'PayRun'],
        summary: 'Get all pay run tags',
        description: 'Gets all the pay run tags',
        operationId: 'GetAllPayRunTags',
      },
    },
  )
  .get('/Employer/:EmployerId/PaySchedule/:PayScheduleId/Tag/:TagId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetTagFromPayScheduleParams,
    headers: EmployerModel.GetTagFromPayScheduleHeaders,
    response: {
      200: 'Tag',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging'],
      summary: 'Get pay schedule tag',
      description: 'Gets the tag from the pay schedule',
      operationId: 'GetTagFromPaySchedule',
    },
  })
  .put('/Employer/:EmployerId/PaySchedule/:PayScheduleId/Tag/:TagId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.PutPayScheduleTagParams,
    headers: EmployerModel.PutPayScheduleTagHeaders,
    response: {
      200: 'Tag',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging'],
      summary: 'Insert pay schedule tag',
      description: 'Inserts a new tag on the pay schedule',
      operationId: 'PutPayScheduleTag',
    },
  })
  .delete(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/Tag/:TagId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.DeletePayScheduleTagParams,
      headers: EmployerModel.DeletePayScheduleTagHeaders,
      response: {
        200: t.Void(),
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging'],
        summary: 'Delete pay schedule tag',
        description: 'Deletes a tag from the pay schedule',
        operationId: 'DeletePayScheduleTag',
      },
    },
  )
  .get('/Employer/:EmployerId/PaySchedule/:PayScheduleId/Tags', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetTagsFromPayScheduleParams,
    headers: EmployerModel.GetTagsFromPayScheduleHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging'],
      summary: 'Get all pay schedule tags',
      description: 'Gets all the tags from the pay schedule',
      operationId: 'GetTagsFromPaySchedule',
    },
  })
  .get('/Employer/:EmployerId/PaySchedules', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetPaySchedulesFromEmployerParams,
    headers: EmployerModel.GetPaySchedulesFromEmployerHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['PaySchedule'],
      summary: 'Gets the pay schedule from the specified employer',
      description: 'Get links to all pay schedules for the specified employer',
      operationId: 'GetPaySchedulesFromEmployer',
    },
  })
  .post('/Employer/:EmployerId/PaySchedules', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.PostPayScheduleParams,
    headers: EmployerModel.PostPayScheduleHeaders,
    body: 'PaySchedule',
    response: {
      201: 'Link',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['PaySchedule'],
      summary: 'Create a new pay schedule',
      description: 'Create a new pay schedule object',
      operationId: 'PostPaySchedule',
    },
  })
  .get('/Employer/:EmployerId/PaySchedules/Tag/:TagId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetPaySchedulesWithTagParams,
    headers: EmployerModel.GetPaySchedulesWithTagHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'PaySchedule'],
      summary: 'Get pay schedule with tag',
      description: 'Gets the pay schedules with the tag',
      operationId: 'GetPaySchedulesWithTag',
    },
  })
  .get('/Employer/:EmployerId/PaySchedules/Tags', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetAllPayScheduleTagsParams,
    headers: EmployerModel.GetAllPayScheduleTagsHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'PaySchedule'],
      summary: 'Get all pay schedule tags',
      description: 'Gets all the pay schedule tags',
      operationId: 'GetAllPayScheduleTags',
    },
  })
  .get('/Employer/:EmployerId/Pension/:PensionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetPensionFromEmployerParams,
    headers: EmployerModel.GetPensionFromEmployerHeaders,
    response: {
      200: 'Pension',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Pension'],
      summary: 'Get pension from employer',
      description: 'Gets the specified pension from employer by pension code.',
      operationId: 'GetPensionFromEmployer',
    },
  })
  .put('/Employer/:EmployerId/Pension/:PensionId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.PutPensionIntoEmployerParams,
    headers: EmployerModel.PutPensionIntoEmployerHeaders,
    body: 'Pension',
    response: {
      200: 'Pension',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Pension'],
      summary: 'Updates the Pension',
      description: 'Updates existing or inserts the specified pension object',
      operationId: 'PutPensionIntoEmployer',
    },
  })
  .delete('/Employer/:EmployerId/Pension/:PensionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.DeletePensionParams,
    headers: EmployerModel.DeletePensionHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Pension'],
      summary: 'Delete a Pension',
      description: 'Delete the specified ppension',
      operationId: 'DeletePension',
    },
  })
  .patch('/Employer/:EmployerId/Pension/:PensionId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.PatchPensionParams,
    headers: EmployerModel.PatchPensionHeaders,
    body: 'Pension',
    response: {
      200: 'Pension',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Pension'],
      summary: 'Patches the pension',
      description: 'Patches the specified pension with the supplied values',
      operationId: 'PatchPension',
    },
  })
  .get(
    '/Employer/:EmployerId/Pension/:PensionId/Revision/:RevisionNumber',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetPensionRevisionByNumberParams,
      headers: EmployerModel.GetPensionRevisionByNumberHeaders,
      response: {
        200: 'Pension',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Pension'],
        summary: 'Gets the pension by revision number',
        description: 'Get the pension revision matching the specified revision number',
        operationId: 'GetPensionRevisionByNumber',
      },
    },
  )
  .delete(
    '/Employer/:EmployerId/Pension/:PensionId/Revision/:RevisionNumber',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.DeletePensionRevisionByNumberParams,
      headers: EmployerModel.DeletePensionRevisionByNumberHeaders,
      response: {
        204: t.Void(),
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Pension'],
        summary: 'Delete an Pension revision matching the specified revision number.',
        description: 'Deletes the specified pension revision for the matching revision number',
        operationId: 'DeletePensionRevisionByNumber',
      },
    },
  )
  .get('/Employer/:EmployerId/Pension/:PensionId/Revisions', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetPensionRevisionsParams,
    headers: EmployerModel.GetPensionRevisionsHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Pension'],
      summary: 'Get all pension revisions',
      description: 'Returns links to all revisions of the pension',
      operationId: 'GetPensionRevisions',
    },
  })
  .get('/Employer/:EmployerId/Pension/:PensionId/:EffectiveDate', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetPensionByEffectiveDateParams,
    headers: EmployerModel.GetPensionByEffectiveDateHeaders,
    response: {
      200: 'Pension',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Pension'],
      summary: 'Get pension by effective date.',
      description: "Returns the penion's state at the specified effective date.",
      operationId: 'GetPensionByEffectiveDate',
    },
  })
  .delete('/Employer/:EmployerId/Pension/:PensionId/:EffectiveDate', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.DeletePensionRevisionParams,
    headers: EmployerModel.DeletePensionRevisionHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Pension'],
      summary: 'Delete an Pension revision matching the specified revision date.',
      description: 'Deletes the specified pension revision for the matching revision date',
      operationId: 'DeletePensionRevision',
    },
  })
  .get('/Employer/:EmployerId/Pensions', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetPensionsFromEmployerParams,
    headers: EmployerModel.GetPensionsFromEmployerHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Pension'],
      summary: 'Get pensions from employer.',
      description: 'Get links to all pensions for the specified employer.',
      operationId: 'GetPensionsFromEmployer',
    },
  })
  .post('/Employer/:EmployerId/Pensions', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.PostPensionIntoEmployerParams,
    headers: EmployerModel.PostPensionIntoEmployerHeaders,
    body: 'Pension',
    response: {
      201: 'Link',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Pension'],
      summary: 'Create a new Pension',
      description: 'Create a new pension object',
      operationId: 'PostPensionIntoEmployer',
    },
  })
  .get('/Employer/:EmployerId/Pensions/:EffectiveDate', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetPensionsByEffectiveDateParams,
    headers: EmployerModel.GetPensionsByEffectiveDateHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Pension'],
      summary: 'Get pensions from employer at a given effective date.',
      description: 'Get links to all pensions for the employer on specified effective date.',
      operationId: 'GetPensionsByEffectiveDate',
    },
  })
  .get('/Employer/:EmployerId/ReportLine/:ReportLineId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetReportLineFromEmployerParams,
    headers: EmployerModel.GetReportLineFromEmployerHeaders,
    response: {
      200: 'ReportLine',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['ReportLine'],
      summary: 'Gets the specified report line from the employer',
      description: 'Returns the specified pay line from employee',
      operationId: 'GetReportLineFromEmployer',
    },
  })
  .get('/Employer/:EmployerId/ReportLines', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetReportLinesFromEmployerParams,
    headers: EmployerModel.GetReportLinesFromEmployerHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['ReportLine'],
      summary: 'Gets the report lines from the specified employer',
      description: 'Get links to all report lines for the specified employee',
      operationId: 'GetReportLinesFromEmployer',
    },
  })
  .get(
    '/Employer/:EmployerId/ReportingInstruction/:ReportingInstructionId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetReportingInstructionFromEmployerParams,
      headers: EmployerModel.GetReportingInstructionFromEmployerHeaders,
      response: {
        200: 'ReportingInstruction',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['ReportLineInstruction'],
        summary: 'Gets the specified reporting instruction from the employer',
        description: 'Returns the specified pay instruction from employee',
        operationId: 'GetReportingInstructionFromEmployer',
      },
    },
  )
  .put(
    '/Employer/:EmployerId/ReportingInstruction/:ReportingInstructionId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.PutReportingInstructionParams,
      headers: EmployerModel.PutReportingInstructionHeaders,
      body: 'ReportingInstruction',
      response: {
        200: 'ReportingInstruction',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['ReportLineInstruction'],
        summary: 'Update a reporting Instruction',
        description: 'Updates the existing specified reporting instruction object',
        operationId: 'PutReportingInstruction',
      },
    },
  )
  .delete(
    '/Employer/:EmployerId/ReportingInstruction/:ReportingInstructionId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.DeleteReportingInstructionParams,
      headers: EmployerModel.DeleteReportingInstructionHeaders,
      response: {
        204: t.Void(),
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['ReportLineInstruction'],
        summary: 'Deletes a reporting instruction',
        description: 'Delete the specified reporting instruction',
        operationId: 'DeleteReportingInstruction',
      },
    },
  )
  .get('/Employer/:EmployerId/ReportingInstructions', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetReportingInstructionsFromEmployerParams,
    headers: EmployerModel.GetReportingInstructionsFromEmployerHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['ReportLineInstruction'],
      summary: 'Gets the reporting instructions from the specified employer',
      description: 'Get links to all pay instructions for the specified employee',
      operationId: 'GetReportingInstructionsFromEmployer',
    },
  })
  .post('/Employer/:EmployerId/ReportingInstructions', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.PostReportingInstructionParams,
    headers: EmployerModel.PostReportingInstructionHeaders,
    body: 'ReportingInstruction',
    response: {
      201: 'Link',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['ReportLineInstruction'],
      summary: 'Creates a new Reporting Instruction',
      description: 'Creates a new reporting instruction object',
      operationId: 'PostReportingInstruction',
    },
  })
  .get('/Employer/:EmployerId/Revision/:RevisionNumber', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetEmployerRevisionByNumberParams,
    headers: EmployerModel.GetEmployerRevisionByNumberHeaders,
    response: {
      200: 'Employer',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employer'],
      summary: 'Gets the employer by revision number',
      description: 'Get the employer revision matching the specified revision number',
      operationId: 'GetEmployerRevisionByNumber',
    },
  })
  .delete('/Employer/:EmployerId/Revision/:RevisionNumber', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.DeleteEmployerRevisionByNumberParams,
    headers: EmployerModel.DeleteEmployerRevisionByNumberHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employer'],
      summary: 'Delete an Employer revision matching the specified revision number.',
      description: 'Deletes the specified employer revision for the matching revision number',
      operationId: 'DeleteEmployerRevisionByNumber',
    },
  })
  .get('/Employer/:EmployerId/Revision/:RevisionNumber/Summary', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetEmployerRevisionSummaryByNumberParams,
    headers: EmployerModel.GetEmployerRevisionSummaryByNumberHeaders,
    response: {
      200: 'EmployerSummary',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employer'],
      summary: 'Gets the employer summary by revision number',
      description: 'Get the employer revision summary matching the specified revision number',
      operationId: 'GetEmployerRevisionSummaryByNumber',
    },
  })
  .get('/Employer/:EmployerId/Revisions', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetEmployerRevisionsParams,
    headers: EmployerModel.GetEmployerRevisionsHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employer'],
      summary: 'Gets the employer revisions',
      description: 'Gets links to all the employer revisions',
      operationId: 'GetEmployerRevisions',
    },
  })
  .get('/Employer/:EmployerId/Revisions/Summary', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetEmployerRevisionSummariesParams,
    headers: EmployerModel.GetEmployerRevisionSummariesHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employer'],
      summary: 'Get all employer revision summaries',
      description: 'Gets links to all employer revision summaries',
      operationId: 'GetEmployerRevisionSummaries',
    },
  })
  .get('/Employer/:EmployerId/RtiTransaction/:RtiTransactionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetRtiTransactionFromEmployerParams,
    headers: EmployerModel.GetRtiTransactionFromEmployerHeaders,
    response: {
      200: 'RtiTransactionBase',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['RTI'],
      summary: 'Get the RTI transaction',
      description: 'Returns the specified RTI transaction',
      operationId: 'GetRtiTransactionFromEmployer',
    },
  })
  .delete('/Employer/:EmployerId/RtiTransaction/:RtiTransactionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.DeleteRtiTransactionParams,
    headers: EmployerModel.DeleteRtiTransactionHeaders,
    response: {
      200: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['RTI'],
      summary: 'Delete the RTI transaction',
      description: 'Deletes the specified RTI transaction',
      operationId: 'DeleteRtiTransaction',
    },
  })
  .get(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId/Summary',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetRtiTransactionSummaryFromEmployerParams,
      headers: EmployerModel.GetRtiTransactionSummaryFromEmployerHeaders,
      response: {
        200: 'RtiTransactionBase',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['RTI'],
        summary: 'Get the RTI transaction summary',
        description:
          'Returns the specified RTI transaction summary data excluding some poroperties',
        operationId: 'GetRtiTransactionSummaryFromEmployer',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId/Tag/:TagId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetTagFromRtiTransactionParams,
      headers: EmployerModel.GetTagFromRtiTransactionHeaders,
      response: {
        200: 'Tag',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging'],
        summary: 'Get RTI transaction tag',
        description: 'Gets the tag from the RTI transaction',
        operationId: 'GetTagFromRtiTransaction',
      },
    },
  )
  .put(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId/Tag/:TagId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.PutRtiTransactionTagParams,
      headers: EmployerModel.PutRtiTransactionTagHeaders,
      response: {
        200: 'Tag',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging'],
        summary: 'Insert RTI transaction tag',
        description: 'Inserts a new tag on the RTI transaction',
        operationId: 'PutRtiTransactionTag',
      },
    },
  )
  .delete(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId/Tag/:TagId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.DeleteRtiTransactionTagParams,
      headers: EmployerModel.DeleteRtiTransactionTagHeaders,
      response: {
        200: t.Void(),
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging'],
        summary: 'Delete RTI transaction tag',
        description: 'Deletes a tag from the RTI transaction',
        operationId: 'DeleteRtiTransactionTag',
      },
    },
  )
  .get('/Employer/:EmployerId/RtiTransaction/:RtiTransactionId/Tags', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetTagsFromRtiTransactionParams,
    headers: EmployerModel.GetTagsFromRtiTransactionHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging'],
      summary: 'Get all tags from RTI transaction',
      description: 'Gets all the tags from the RTI transaction',
      operationId: 'GetTagsFromRtiTransaction',
    },
  })
  .get('/Employer/:EmployerId/RtiTransactions', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetRtiTransactionsFromEmployerParams,
    headers: EmployerModel.GetRtiTransactionsFromEmployerHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['RTI'],
      summary: 'Get all RTI transactions for the employer',
      description: 'Get links for all RTI transactions for the specified employer',
      operationId: 'GetRtiTransactionsFromEmployer',
    },
  })
  .get('/Employer/:EmployerId/RtiTransactions/Summary', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetRtiTransactionSummariesFromEmployerParams,
    headers: EmployerModel.GetRtiTransactionSummariesFromEmployerHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['RTI'],
      summary: 'Get all RTI transaction summaries for the employer',
      description: 'Get links for all RTI transaction summaries for the specified employer',
      operationId: 'GetRtiTransactionSummariesFromEmployer',
    },
  })
  .get('/Employer/:EmployerId/RtiTransactions/Tag/:TagId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetRtiTransactionsWithTagParams,
    headers: EmployerModel.GetRtiTransactionsWithTagHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'RTI'],
      summary: 'Get RTI transactions with tag',
      description: 'Gets the RTI transactions with the tag',
      operationId: 'GetRtiTransactionsWithTag',
    },
  })
  .get('/Employer/:EmployerId/RtiTransactions/Tags', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetAllRtiTransactionTagsParams,
    headers: EmployerModel.GetAllRtiTransactionTagsHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'RTI'],
      summary: 'Get all RTI transaction tags',
      description: 'Gets all the RTI transaction tags',
      operationId: 'GetAllRtiTransactionTags',
    },
  })
  .get('/Employer/:EmployerId/Secret/:SecretId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetEmployerSecretParams,
    headers: EmployerModel.GetEmployerSecretHeaders,
    response: {
      200: 'EmployerSecret',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employer'],
      summary: 'Get employer secret',
      description: 'Get the public visible employer secret object',
      operationId: 'GetEmployerSecret',
    },
  })
  .put('/Employer/:EmployerId/Secret/:SecretId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.PutEmployerSecretParams,
    headers: EmployerModel.PutEmployerSecretHeaders,
    response: {
      201: 'EmployerSecret',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employer'],
      summary: 'Create a new employer secret',
      description: 'Create / update an employer secret at the given resource location',
      operationId: 'PutEmployerSecret',
    },
  })
  .delete('/Employer/:EmployerId/Secret/:SecretId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.DeleteEmployerSecretParams,
    headers: EmployerModel.DeleteEmployerSecretHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employer'],
      summary: 'Deletes employer secret',
      description: 'Deletes an employer secret from the given resource location',
      operationId: 'DeleteEmployerSecret',
    },
  })
  .get('/Employer/:EmployerId/Secrets', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetEmployerSecretsParams,
    headers: EmployerModel.GetEmployerSecretsHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employer'],
      summary: 'Get all employer secret links',
      description: 'Get all the employer secret links',
      operationId: 'GetEmployerSecrets',
    },
  })
  .post('/Employer/:EmployerId/Secrets', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.PostEmployerSecretParams,
    headers: EmployerModel.PostEmployerSecretHeaders,
    response: {
      201: 'Link',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employer'],
      summary: 'Create a new employer secret',
      description: 'Create new employer secret using auto generated resource location key',
      operationId: 'PostEmployerSecret',
    },
  })
  .get('/Employer/:EmployerId/SubContractor/:SubContractorId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetSubContractorFromEmployerParams,
    headers: EmployerModel.GetSubContractorFromEmployerHeaders,
    response: {
      200: 'SubContractor',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['SubContractor'],
      summary: 'Get sub contractor from employer',
      description: 'Gets the specified sub contractor from employer.',
      operationId: 'GetSubContractorFromEmployer',
    },
  })
  .put('/Employer/:EmployerId/SubContractor/:SubContractorId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.PutSubContractorIntoEmployerParams,
    headers: EmployerModel.PutSubContractorIntoEmployerHeaders,
    body: 'SubContractor',
    response: {
      200: 'SubContractor',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['SubContractor'],
      summary: 'Updates the sub contractor',
      description: 'Updates the existing specified sub contractor object',
      operationId: 'PutSubContractorIntoEmployer',
    },
  })
  .delete('/Employer/:EmployerId/SubContractor/:SubContractorId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.DeleteSubContractorParams,
    headers: EmployerModel.DeleteSubContractorHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['SubContractor'],
      summary: 'Delete an sub contractor',
      description: 'Delete the specified sub contractor',
      operationId: 'DeleteSubContractor',
    },
  })
  .patch(
    '/Employer/:EmployerId/SubContractor/:SubContractorId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.PatchSubContractorParams,
      headers: EmployerModel.PatchSubContractorHeaders,
      body: 'SubContractor',
      response: {
        200: 'SubContractor',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['SubContractor'],
        summary: 'Patches the sub contractor',
        description: 'Patches the specified sub contractor with the supplied values',
        operationId: 'PatchSubContractor',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetCisInstructionFromSubContractorParams,
      headers: EmployerModel.GetCisInstructionFromSubContractorHeaders,
      response: {
        200: 'CisInstruction',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['CIS'],
        summary: 'Get CIS instruction from sub contractor',
        description: 'Gets the specified CIS instruction from sub contractor.',
        operationId: 'GetCisInstructionFromSubContractor',
      },
    },
  )
  .put(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.PutCisInstructionIntoSubContractorParams,
      headers: EmployerModel.PutCisInstructionIntoSubContractorHeaders,
      body: 'CisInstruction',
      response: {
        200: 'CisInstruction',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['CIS'],
        summary: 'Updates the CIS instruction',
        description: 'Insert or update existing CIS instruction object',
        operationId: 'PutCisInstructionIntoSubContractor',
      },
    },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.DeleteCisInstructionParams,
      headers: EmployerModel.DeleteCisInstructionHeaders,
      response: {
        204: t.Void(),
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['CIS'],
        summary: 'Delete a CIS instruction',
        description: 'Delete the specified CIS instruction',
        operationId: 'DeleteCisInstruction',
      },
    },
  )
  .patch(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.PatchCisInstructionParams,
      headers: EmployerModel.PatchCisInstructionHeaders,
      response: {
        200: 'CisInstruction',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['CIS'],
        summary: 'Patches the CIS instruction',
        description: 'Update an existing CIS instruction object',
        operationId: 'PatchCisInstruction',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId/Tag/:TagId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetTagFromCisInstructionParams,
      headers: EmployerModel.GetTagFromCisInstructionHeaders,
      response: {
        200: 'Tag',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging', 'CIS'],
        summary: 'Get CIS instruction tag',
        description: 'Gets the tag from the CIS instruction',
        operationId: 'GetTagFromCisInstruction',
      },
    },
  )
  .put(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId/Tag/:TagId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.PutCisInstructionTagParams,
      headers: EmployerModel.PutCisInstructionTagHeaders,
      response: {
        200: 'Tag',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging', 'CIS'],
        summary: 'Insert CIS instruction tag',
        description: 'Inserts a new tag on the CIS instruction',
        operationId: 'PutCisInstructionTag',
      },
    },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId/Tag/:TagId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.DeleteCisInstructionTagParams,
      headers: EmployerModel.DeleteCisInstructionTagHeaders,
      response: {
        200: t.Void(),
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging', 'CIS'],
        summary: 'Delete CIS instruction tag',
        description: 'Deletes a tag from the CIS instruction',
        operationId: 'DeleteCisInstructionTag',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId/Tags',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetTagsFromCisInstructionParams,
      headers: EmployerModel.GetTagsFromCisInstructionHeaders,
      response: {
        200: 'LinkCollection',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging', 'CIS'],
        summary: 'Get all tags from the CIS instruction',
        description: 'Gets all the tags from the CIS instruction',
        operationId: 'GetTagsFromCisInstruction',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstructions',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetCisInstructionsFromSubContractorParams,
      headers: EmployerModel.GetCisInstructionsFromSubContractorHeaders,
      response: {
        200: 'LinkCollection',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['CIS'],
        summary: 'Get CIS instructions from sub contractor.',
        description: 'Get links to all CIS instructions for the specified sub contractor.',
        operationId: 'GetCisInstructionsFromSubContractor',
      },
    },
  )
  .post(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstructions',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.PostCisInstructionIntoSubContractorParams,
      headers: EmployerModel.PostCisInstructionIntoSubContractorHeaders,
      body: 'CisInstruction',
      response: {
        201: 'Link',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['CIS'],
        summary: 'Create a new CIS instruction',
        description: 'Create a new CIS instruction object',
        operationId: 'PostCisInstructionIntoSubContractor',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstructions/Tag/:TagId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetCisInstructionsWithTagParams,
      headers: EmployerModel.GetCisInstructionsWithTagHeaders,
      response: {
        200: 'LinkCollection',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging', 'CIS'],
        summary: 'Get CIS instructions with tag',
        description: 'Gets the CIS instruction with the tag',
        operationId: 'GetCisInstructionsWithTag',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstructions/Tags',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetAllCisInstructionTagsParams,
      headers: EmployerModel.GetAllCisInstructionTagsHeaders,
      response: {
        200: 'LinkCollection',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging', 'CIS'],
        summary: 'Get all CIS instruction tags',
        description: 'Gets all the CIS instruction tags',
        operationId: 'GetAllCisInstructionTags',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetCisLineFromSubContractorParams,
      headers: EmployerModel.GetCisLineFromSubContractorHeaders,
      response: {
        200: 'CisLine',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['CIS'],
        summary: 'Get CIS line from sub contractor',
        description: 'Gets the specified CIS line from sub contractor.',
        operationId: 'GetCisLineFromSubContractor',
      },
    },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.DeleteCisLineParams,
      headers: EmployerModel.DeleteCisLineHeaders,
      response: {
        204: t.Void(),
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['CIS'],
        summary: 'Delete a CIS line',
        description: 'Delete the specified CIS line',
        operationId: 'DeleteCisLine',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId/Tag/:TagId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetTagFromCisLineParams,
      headers: EmployerModel.GetTagFromCisLineHeaders,
      response: {
        200: 'Tag',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging', 'CIS'],
        summary: 'Get CIS line tag',
        description: 'Gets the tag from the CIS line',
        operationId: 'GetTagFromCisLine',
      },
    },
  )
  .put(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId/Tag/:TagId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.PutCisLineTagParams,
      headers: EmployerModel.PutCisLineTagHeaders,
      response: {
        200: 'Tag',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging', 'CIS'],
        summary: 'Insert CIS line tag',
        description: 'Inserts a new tag on the CIS line',
        operationId: 'PutCisLineTag',
      },
    },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId/Tag/:TagId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.DeleteCisLineTagParams,
      headers: EmployerModel.DeleteCisLineTagHeaders,
      response: {
        200: t.Void(),
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging', 'CIS'],
        summary: 'Delete CIS line tag',
        description: 'Deletes a tag from the CIS line',
        operationId: 'DeleteCisLineTag',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId/Tags',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetTagsFromCisLineParams,
      headers: EmployerModel.GetTagsFromCisLineHeaders,
      response: {
        200: 'LinkCollection',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging', 'CIS'],
        summary: 'Get all tags from the CIS line',
        description: 'Gets all the tags from the CIS line',
        operationId: 'GetTagsFromCisLine',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLines',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetCisLinesFromSubContractorParams,
      headers: EmployerModel.GetCisLinesFromSubContractorHeaders,
      response: {
        200: 'LinkCollection',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['CIS'],
        summary: 'Get CIS lines from sub contractor.',
        description: 'Get links to all CIS lines for the specified sub contractor.',
        operationId: 'GetCisLinesFromSubContractor',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLines/Tag/:TagId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetCisLinesWithTagParams,
      headers: EmployerModel.GetCisLinesWithTagHeaders,
      response: {
        200: 'LinkCollection',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging', 'CIS'],
        summary: 'Get CIS lines with tag',
        description: 'Gets the CIS line with the tag',
        operationId: 'GetCisLinesWithTag',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLines/Tags',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetAllCisLineTagsParams,
      headers: EmployerModel.GetAllCisLineTagsHeaders,
      response: {
        200: 'LinkCollection',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging', 'CIS'],
        summary: 'Get all CIS line tags',
        description: 'Gets all the CIS line tags',
        operationId: 'GetAllCisLineTags',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/JournalLines',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetJournalLinesFromSubContractorParams,
      headers: EmployerModel.GetJournalLinesFromSubContractorHeaders,
      response: {
        200: 'LinkCollection',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Journals'],
        summary: 'Gets the journal Lines from the specified sub contractor',
        description: 'Get links to all journal lines for the specified sub contractor',
        operationId: 'GetJournalLinesFromSubContractor',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Revision/:RevisionNumber',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetSubContractorRevisionByNumberParams,
      headers: EmployerModel.GetSubContractorRevisionByNumberHeaders,
      response: {
        200: 'SubContractor',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['SubContractor'],
        summary: 'Gets the sub contractor by revision number',
        description: 'Get the sub contractor revision matching the specified revision number',
        operationId: 'GetSubContractorRevisionByNumber',
      },
    },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Revision/:RevisionNumber',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.DeleteSubContractorRevisionByNumberParams,
      headers: EmployerModel.DeleteSubContractorRevisionByNumberHeaders,
      response: {
        204: t.Void(),
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['SubContractor'],
        summary: 'Delete an SubContractor revision matching the specified revision number.',
        description:
          'Deletes the specified sub contractor revision for the matching revision number',
        operationId: 'DeleteSubContractorRevisionByNumber',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Revisions',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetSubContractorRevisionsParams,
      headers: EmployerModel.GetSubContractorRevisionsHeaders,
      response: {
        200: 'LinkCollection',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['SubContractor'],
        summary: 'Get all sub contractor revisions',
        description: 'Gets links to all the sub contractor revisions',
        operationId: 'GetSubContractorRevisions',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tag/:TagId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetTagFromSubContractorParams,
      headers: EmployerModel.GetTagFromSubContractorHeaders,
      response: {
        200: 'Tag',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging', 'CIS'],
        summary: 'Get sub contractor tag',
        description: 'Gets the tag from the sub contractor',
        operationId: 'GetTagFromSubContractor',
      },
    },
  )
  .put(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tag/:TagId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.PutSubContractorTagParams,
      headers: EmployerModel.PutSubContractorTagHeaders,
      response: {
        200: 'Tag',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging', 'CIS'],
        summary: 'Insert sub contractor tag',
        description: 'Inserts a new tag on the sub contractor',
        operationId: 'PutSubContractorTag',
      },
    },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tag/:TagId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.DeleteSubContractorTagParams,
      headers: EmployerModel.DeleteSubContractorTagHeaders,
      response: {
        200: t.Void(),
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging', 'CIS'],
        summary: 'Delete sub contractor tag',
        description: 'Deletes a tag from the sub contractor',
        operationId: 'DeleteSubContractorTag',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tag/:TagId/:EffectiveDate',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetTagFromSubContractorRevisionParams,
      headers: EmployerModel.GetTagFromSubContractorRevisionHeaders,
      response: {
        200: 'Tag',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging', 'CIS'],
        summary: 'Get sub contractor revision tag',
        description: 'Gets the tag from the sub contractor revision',
        operationId: 'GetTagFromSubContractorRevision',
      },
    },
  )
  .get('/Employer/:EmployerId/SubContractor/:SubContractorId/Tags', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetTagsFromSubContractorParams,
    headers: EmployerModel.GetTagsFromSubContractorHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'CIS'],
      summary: 'Get all tags from the sub contractor',
      description: 'Gets all the tags from the sub contractor',
      operationId: 'GetTagsFromSubContractor',
    },
  })
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tags/:EffectiveDate',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetTagsFromSubContractorRevisionParams,
      headers: EmployerModel.GetTagsFromSubContractorRevisionHeaders,
      response: {
        200: 'LinkCollection',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging', 'CIS'],
        summary: 'Get all sub contractor revision tags',
        description: 'Gets all the tags from the sub contractor revision',
        operationId: 'GetTagsFromSubContractorRevision',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/:EffectiveDate',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetSubContractorByEffectiveDateParams,
      headers: EmployerModel.GetSubContractorByEffectiveDateHeaders,
      response: {
        200: 'SubContractor',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['SubContractor'],
        summary: 'Get sub contractor by effective date.',
        description: "Returns the sub contractor's state at the specified effective date.",
        operationId: 'GetSubContractorByEffectiveDate',
      },
    },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/:EffectiveDate',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.DeleteSubContractorRevisionParams,
      headers: EmployerModel.DeleteSubContractorRevisionHeaders,
      response: {
        204: t.Void(),
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['SubContractor'],
        summary: 'Delete an sub contractor revision matching the specified revision date.',
        description: 'Deletes the specified sub contractor revision for the matching revision date',
        operationId: 'DeleteSubContractorRevision',
      },
    },
  )
  .get('/Employer/:EmployerId/SubContractors', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetSubContractorsFromEmployerParams,
    headers: EmployerModel.GetSubContractorsFromEmployerHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['SubContractor'],
      summary: 'Get sub contractors from employer.',
      description: 'Get links to all sub contractors for the specified employer.',
      operationId: 'GetSubContractorsFromEmployer',
    },
  })
  .post('/Employer/:EmployerId/SubContractors', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.PostSubContractorIntoEmployerParams,
    headers: EmployerModel.PostSubContractorIntoEmployerHeaders,
    body: 'SubContractor',
    response: {
      201: 'Link',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['SubContractor'],
      summary: 'Create a new sub contractor',
      description: 'Create a new sub contractor object',
      operationId: 'PostSubContractorIntoEmployer',
    },
  })
  .get('/Employer/:EmployerId/SubContractors/Tag/:TagId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetSubContractorsWithTagParams,
    headers: EmployerModel.GetSubContractorsWithTagHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'CIS'],
      summary: 'Get sub contractors with tag',
      description: 'Gets the sub contractor with the tag',
      operationId: 'GetSubContractorsWithTag',
    },
  })
  .get('/Employer/:EmployerId/SubContractors/Tags', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetAllSubContractorTagsParams,
    headers: EmployerModel.GetAllSubContractorTagsHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'CIS'],
      summary: 'Get all sub contractor tags',
      description: 'Gets all the sub contractor tags',
      operationId: 'GetAllSubContractorTags',
    },
  })
  .get('/Employer/:EmployerId/SubContractors/:EffectiveDate', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetSubContractorsByEffectiveDateParams,
    headers: EmployerModel.GetSubContractorsByEffectiveDateHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['SubContractor'],
      summary: 'Get sub contractors from employer at a given effective date.',
      description: 'Get links to all sub contractors for the employer on specified effective date.',
      operationId: 'GetSubContractorsByEffectiveDate',
    },
  })
  .get('/Employer/:EmployerId/Summary', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetEmployerSummaryParams,
    headers: EmployerModel.GetEmployerSummaryHeaders,
    response: {
      200: 'EmployerSummary',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employer'],
      summary: 'Get employer summary',
      description: 'Gets the specified employer summary data.',
      operationId: 'GetEmployerSummary',
    },
  })
  .get('/Employer/:EmployerId/Tag/:TagId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetTagFromEmployerParams,
    headers: EmployerModel.GetTagFromEmployerHeaders,
    response: {
      200: 'Tag',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging'],
      summary: 'Get employer tag',
      description: 'Gets the tag from the employer',
      operationId: 'GetTagFromEmployer',
    },
  })
  .put('/Employer/:EmployerId/Tag/:TagId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.PutEmployerTagParams,
    headers: EmployerModel.PutEmployerTagHeaders,
    response: {
      200: 'Tag',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging'],
      summary: 'Insert employer tag',
      description: 'Inserts a new tag on the employer',
      operationId: 'PutEmployerTag',
    },
  })
  .delete('/Employer/:EmployerId/Tag/:TagId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.DeleteEmployerTagParams,
    headers: EmployerModel.DeleteEmployerTagHeaders,
    response: {
      200: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging'],
      summary: 'Delete employer tag',
      description: 'Deletes a tag from the employer',
      operationId: 'DeleteEmployerTag',
    },
  })
  .get('/Employer/:EmployerId/Tag/:TagId/:EffectiveDate', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetTagFromEmployerRevisionParams,
    headers: EmployerModel.GetTagFromEmployerRevisionHeaders,
    response: {
      200: 'Tag',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging'],
      summary: 'Get employer revision tag',
      description: 'Gets the tag from the employer revision',
      operationId: 'GetTagFromEmployerRevision',
    },
  })
  .get('/Employer/:EmployerId/Tags', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetTagsFromEmployerParams,
    headers: EmployerModel.GetTagsFromEmployerHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging'],
      summary: 'Get all employer tags',
      description: 'Gets all the tags from the employer',
      operationId: 'GetTagsFromEmployer',
    },
  })
  .get('/Employer/:EmployerId/Tags/:EffectiveDate', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetTagsFromEmployerRevisionParams,
    headers: EmployerModel.GetTagsFromEmployerRevisionHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging'],
      summary: 'Get all employer revision tags',
      description: 'Gets all the tags from the employer revision',
      operationId: 'GetTagsFromEmployerRevision',
    },
  })
  .get(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetThirdPartyTransactionParams,
      headers: EmployerModel.GetThirdPartyTransactionHeaders,
      response: {
        200: 'ThirdPartyTransaction',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['ThirdPartyTransmission'],
        summary: 'Get a third party transaction',
        description: 'Get a third party transaction',
        operationId: 'GetThirdPartyTransaction',
      },
    },
  )
  .delete(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.DeleteThirdPartyTransactionParams,
      headers: EmployerModel.DeleteThirdPartyTransactionHeaders,
      response: {
        204: t.Void(),
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['ThirdPartyTransmission'],
        summary: 'Delete third party transaction',
        description: 'Deletes a third party transaction record from the given resource location',
        operationId: 'DeleteThirdPartyTransaction',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId/Tag/:TagId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetTagFromThirdPartyTransactionParams,
      headers: EmployerModel.GetTagFromThirdPartyTransactionHeaders,
      response: {
        200: 'Tag',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging', 'ThirdPartyTransaction'],
        summary: 'Get third party transaction tag',
        description: 'Gets a tag from the third party transaction',
        operationId: 'GetTagFromThirdPartyTransaction',
      },
    },
  )
  .put(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId/Tag/:TagId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.PutThirdPartyTransactionTagParams,
      headers: EmployerModel.PutThirdPartyTransactionTagHeaders,
      response: {
        200: 'Tag',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging', 'ThirdPartyTransaction'],
        summary: 'insert third party transaction tag',
        description: 'Inserts a tag on the third party transaction',
        operationId: 'PutThirdPartyTransactionTag',
      },
    },
  )
  .delete(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId/Tag/:TagId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.DeleteThirdPartyTransactionTagParams,
      headers: EmployerModel.DeleteThirdPartyTransactionTagHeaders,
      response: {
        200: t.Void(),
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging', 'ThirdPartyTransaction'],
        summary: 'Delete third party transaction tag',
        description: 'Deletes a tag from the third party transaction',
        operationId: 'DeleteThirdPartyTransactionTag',
      },
    },
  )
  .get(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId/Tags',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployerModel.GetTagsFromThirdPartyTransactionParams,
      headers: EmployerModel.GetTagsFromThirdPartyTransactionHeaders,
      response: {
        200: 'LinkCollection',
        400: 'ErrorModel',
        401: 'ErrorModel',
        404: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Tagging', 'ThirdPartyTransaction'],
        summary: 'Get tags from third party transaction',
        description: 'Gets all tags from the third party transaction',
        operationId: 'GetTagsFromThirdPartyTransaction',
      },
    },
  )
  .get('/Employer/:EmployerId/ThirdPartyTransactions', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetThirdPartyTransactionsParams,
    headers: EmployerModel.GetThirdPartyTransactionsHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['ThirdPartyTransmission'],
      summary: 'Get all third party transaction links',
      description: 'Get all third party transaction links',
      operationId: 'GetThirdPartyTransactions',
    },
  })
  .get('/Employer/:EmployerId/ThirdPartyTransactions/Tag/:TagId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetAllThirdPartyTransactionsWithTagParams,
    headers: EmployerModel.GetAllThirdPartyTransactionsWithTagHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'ThirdPartyTransaction'],
      summary: 'Get links to tagged third party transactions',
      description: 'Gets the third party transactions with the specified tag',
      operationId: 'GetAllThirdPartyTransactionsWithTag',
    },
  })
  .get('/Employer/:EmployerId/ThirdPartyTransactions/Tags', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetAllThirdPartyTransactionTagsParams,
    headers: EmployerModel.GetAllThirdPartyTransactionTagsHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tagging', 'ThirdPartyTransaction'],
      summary: 'Get all third party transaction tags',
      description: 'Gets all the third party transaction tags',
      operationId: 'GetAllThirdPartyTransactionTags',
    },
  })
  .get('/Employer/:EmployerId/:EffectiveDate', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetEmployerByEffectiveDateParams,
    headers: EmployerModel.GetEmployerByEffectiveDateHeaders,
    response: {
      200: 'Employer',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employer'],
      summary: 'Gets the employer at the specified effective',
      description: "Returns the employer's state at the specified effective date.",
      operationId: 'GetEmployerByEffectiveDate',
    },
  })
  .delete('/Employer/:EmployerId/:EffectiveDate', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.DeleteEmployerRevisionParams,
    headers: EmployerModel.DeleteEmployerRevisionHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employer'],
      summary: 'Delete an Employer revision matching the specified revision date.',
      description: 'Deletes the specified employer revision for the matching revision date',
      operationId: 'DeleteEmployerRevision',
    },
  })
  .get('/Employer/:EmployerId/:EffectiveDate/Summary', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployerModel.GetEmployerSummaryByEffectiveDateParams,
    headers: EmployerModel.GetEmployerSummaryByEffectiveDateHeaders,
    response: {
      200: 'EmployerSummary',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Employer'],
      summary: 'Get employer summary by effective date.',
      description: 'Gets the employer summary for the specified effective date.',
      operationId: 'GetEmployerSummaryByEffectiveDate',
    },
  })

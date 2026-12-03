import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AEAssessmentSchema,
  CisInstructionSchema,
  CisLineTypeSchema,
  EmployeeSchema,
  EmployerSchema,
  HolidaySchemeSchema,
  NominalCodeSchema,
  PayCodeSchema,
  PayInstructionSchema,
  PayScheduleSchema,
  PensionSchema,
  ReportingInstructionSchema,
  SubContractorSchema,
} from '../components'

export const employerHandler = new Hono()
  .get(
    '/Employer/:EmployerId',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', EmployerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', EmployerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId',
    sValidator('param', type({ EmployerId: 'string', CisLineTypeId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId',
    sValidator('param', type({ EmployerId: 'string', CisLineTypeId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', CisLineTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId',
    sValidator('param', type({ EmployerId: 'string', CisLineTypeId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId/Tag/:TagId',
    sValidator('param', type({ EmployerId: 'string', CisLineTypeId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId/Tag/:TagId',
    sValidator('param', type({ EmployerId: 'string', CisLineTypeId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId/Tag/:TagId',
    sValidator('param', type({ EmployerId: 'string', CisLineTypeId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId/Tags',
    sValidator('param', type({ EmployerId: 'string', CisLineTypeId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/CisLineTypes',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/CisLineTypes',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', CisLineTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/CisLineTypes/Tag/:TagId',
    sValidator('param', type({ EmployerId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/CisLineTypes/Tags',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/CisTransaction/:CisTransactionId',
    sValidator('param', type({ EmployerId: 'string', CisTransactionId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/CisTransaction/:CisTransactionId',
    sValidator('param', type({ EmployerId: 'string', CisTransactionId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/CisTransactions',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/DpsMessage/:DpsMessageId',
    sValidator('param', type({ EmployerId: 'string', DpsMessageId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/DpsMessage/:DpsMessageId',
    sValidator('param', type({ EmployerId: 'string', DpsMessageId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/DpsMessage/:DpsMessageId',
    sValidator('param', type({ EmployerId: 'string', DpsMessageId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId/DpsMessage/:DpsMessageId',
    sValidator('param', type({ EmployerId: 'string', DpsMessageId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/DpsMessages',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/DpsMessages',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId',
    sValidator('param', type({ EmployerId: 'string', EmployeeId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId',
    sValidator('param', type({ EmployerId: 'string', EmployeeId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', EmployeeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId',
    sValidator('param', type({ EmployerId: 'string', EmployeeId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId/Employee/:EmployeeId',
    sValidator('param', type({ EmployerId: 'string', EmployeeId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', EmployeeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/AEAssessment/:AEAssessmentId',
    sValidator(
      'param',
      type({ EmployerId: 'string', EmployeeId: 'string', AEAssessmentId: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId/AEAssessment/:AEAssessmentId',
    sValidator(
      'param',
      type({ EmployerId: 'string', EmployeeId: 'string', AEAssessmentId: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', AEAssessmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/AEAssessment/:AEAssessmentId',
    sValidator(
      'param',
      type({ EmployerId: 'string', EmployeeId: 'string', AEAssessmentId: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/AEAssessments',
    sValidator('param', type({ EmployerId: 'string', EmployeeId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/Employee/:EmployeeId/AEAssessments',
    sValidator('param', type({ EmployerId: 'string', EmployeeId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', AEAssessmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Commentaries',
    sValidator('param', type({ EmployerId: 'string', EmployeeId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Commentary/:CommentaryId',
    sValidator(
      'param',
      type({ EmployerId: 'string', EmployeeId: 'string', CommentaryId: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/JournalLines',
    sValidator('param', type({ EmployerId: 'string', EmployeeId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId',
    sValidator(
      'param',
      type({ EmployerId: 'string', EmployeeId: 'string', PayInstructionId: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId',
    sValidator(
      'param',
      type({ EmployerId: 'string', EmployeeId: 'string', PayInstructionId: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', PayInstructionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId',
    sValidator(
      'param',
      type({ EmployerId: 'string', EmployeeId: 'string', PayInstructionId: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId',
    sValidator(
      'param',
      type({ EmployerId: 'string', EmployeeId: 'string', PayInstructionId: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', PayInstructionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId/Tag/:TagId',
    sValidator(
      'param',
      type({
        EmployerId: 'string',
        EmployeeId: 'string',
        PayInstructionId: 'string',
        TagId: 'string',
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId/Tag/:TagId',
    sValidator(
      'param',
      type({
        EmployerId: 'string',
        EmployeeId: 'string',
        PayInstructionId: 'string',
        TagId: 'string',
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId/Tag/:TagId',
    sValidator(
      'param',
      type({
        EmployerId: 'string',
        EmployeeId: 'string',
        PayInstructionId: 'string',
        TagId: 'string',
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId/Tags',
    sValidator(
      'param',
      type({ EmployerId: 'string', EmployeeId: 'string', PayInstructionId: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstructions',
    sValidator('param', type({ EmployerId: 'string', EmployeeId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstructions',
    sValidator('param', type({ EmployerId: 'string', EmployeeId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', PayInstructionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstructions/Tag/:TagId',
    sValidator('param', type({ EmployerId: 'string', EmployeeId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstructions/Tags',
    sValidator('param', type({ EmployerId: 'string', EmployeeId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLine/:PayLineId',
    sValidator('param', type({ EmployerId: 'string', EmployeeId: 'string', PayLineId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLine/:PayLineId/Tag/:TagId',
    sValidator(
      'param',
      type({ EmployerId: 'string', EmployeeId: 'string', PayLineId: 'string', TagId: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLine/:PayLineId/Tag/:TagId',
    sValidator(
      'param',
      type({ EmployerId: 'string', EmployeeId: 'string', PayLineId: 'string', TagId: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLine/:PayLineId/Tag/:TagId',
    sValidator(
      'param',
      type({ EmployerId: 'string', EmployeeId: 'string', PayLineId: 'string', TagId: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLine/:PayLineId/Tags',
    sValidator('param', type({ EmployerId: 'string', EmployeeId: 'string', PayLineId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLines',
    sValidator('param', type({ EmployerId: 'string', EmployeeId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLines/Tag/:TagId',
    sValidator('param', type({ EmployerId: 'string', EmployeeId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLines/Tags',
    sValidator('param', type({ EmployerId: 'string', EmployeeId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayRuns',
    sValidator('param', type({ EmployerId: 'string', EmployeeId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Revision/:RevisionNumber',
    sValidator(
      'param',
      type({ EmployerId: 'string', EmployeeId: 'string', RevisionNumber: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/Revision/:RevisionNumber',
    sValidator(
      'param',
      type({ EmployerId: 'string', EmployeeId: 'string', RevisionNumber: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Revision/:RevisionNumber/Summary',
    sValidator(
      'param',
      type({ EmployerId: 'string', EmployeeId: 'string', RevisionNumber: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Revisions',
    sValidator('param', type({ EmployerId: 'string', EmployeeId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Revisions/Summary',
    sValidator('param', type({ EmployerId: 'string', EmployeeId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Secret/:SecretId',
    sValidator('param', type({ EmployerId: 'string', EmployeeId: 'string', SecretId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId/Secret/:SecretId',
    sValidator('param', type({ EmployerId: 'string', EmployeeId: 'string', SecretId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/Secret/:SecretId',
    sValidator('param', type({ EmployerId: 'string', EmployeeId: 'string', SecretId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Secrets',
    sValidator('param', type({ EmployerId: 'string', EmployeeId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/Employee/:EmployeeId/Secrets',
    sValidator('param', type({ EmployerId: 'string', EmployeeId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Summary',
    sValidator('param', type({ EmployerId: 'string', EmployeeId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Tag/:TagId',
    sValidator('param', type({ EmployerId: 'string', EmployeeId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId/Tag/:TagId',
    sValidator('param', type({ EmployerId: 'string', EmployeeId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/Tag/:TagId',
    sValidator('param', type({ EmployerId: 'string', EmployeeId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Tag/:TagId/:EffectiveDate',
    sValidator(
      'param',
      type({
        EmployerId: 'string',
        EmployeeId: 'string',
        TagId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Tags',
    sValidator('param', type({ EmployerId: 'string', EmployeeId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Tags/:EffectiveDate',
    sValidator(
      'param',
      type({
        EmployerId: 'string',
        EmployeeId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/:EffectiveDate',
    sValidator(
      'param',
      type({
        EmployerId: 'string',
        EmployeeId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/:EffectiveDate',
    sValidator(
      'param',
      type({
        EmployerId: 'string',
        EmployeeId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/:EffectiveDate/Summary',
    sValidator(
      'param',
      type({
        EmployerId: 'string',
        EmployeeId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employees',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/Employees',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', EmployeeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employees/Summary',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employees/Tag/:TagId',
    sValidator('param', type({ EmployerId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employees/Tags',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employees/:EffectiveDate',
    sValidator(
      'param',
      type({
        EmployerId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employees/:EffectiveDate/Summary',
    sValidator(
      'param',
      type({
        EmployerId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId',
    sValidator('param', type({ EmployerId: 'string', HolidaySchemeId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId',
    sValidator('param', type({ EmployerId: 'string', HolidaySchemeId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', HolidaySchemeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId',
    sValidator('param', type({ EmployerId: 'string', HolidaySchemeId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId',
    sValidator('param', type({ EmployerId: 'string', HolidaySchemeId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', HolidaySchemeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Revision/:RevisionNumber',
    sValidator(
      'param',
      type({ EmployerId: 'string', HolidaySchemeId: 'string', RevisionNumber: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Revision/:RevisionNumber',
    sValidator(
      'param',
      type({ EmployerId: 'string', HolidaySchemeId: 'string', RevisionNumber: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Revisions',
    sValidator('param', type({ EmployerId: 'string', HolidaySchemeId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tag/:TagId',
    sValidator('param', type({ EmployerId: 'string', HolidaySchemeId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tag/:TagId',
    sValidator('param', type({ EmployerId: 'string', HolidaySchemeId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tag/:TagId',
    sValidator('param', type({ EmployerId: 'string', HolidaySchemeId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tag/:TagId/:EffectiveDate',
    sValidator(
      'param',
      type({
        EmployerId: 'string',
        HolidaySchemeId: 'string',
        TagId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tags',
    sValidator('param', type({ EmployerId: 'string', HolidaySchemeId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tags/:EffectiveDate',
    sValidator(
      'param',
      type({
        EmployerId: 'string',
        HolidaySchemeId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/:EffectiveDate',
    sValidator(
      'param',
      type({
        EmployerId: 'string',
        HolidaySchemeId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/:EffectiveDate',
    sValidator(
      'param',
      type({
        EmployerId: 'string',
        HolidaySchemeId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidaySchemes',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/HolidaySchemes',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', HolidaySchemeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidaySchemes/Tag/:TagId',
    sValidator('param', type({ EmployerId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidaySchemes/Tags',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidaySchemes/:EffectiveDate',
    sValidator(
      'param',
      type({
        EmployerId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/JournalInstruction/:JournalInstructionId',
    sValidator('param', type({ EmployerId: 'string', JournalInstructionId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/JournalInstruction/:JournalInstructionId',
    sValidator('param', type({ EmployerId: 'string', JournalInstructionId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/JournalInstruction/:JournalInstructionId',
    sValidator('param', type({ EmployerId: 'string', JournalInstructionId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/JournalInstructions',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/JournalInstructions',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/JournalLine/:JournalLineId',
    sValidator('param', type({ EmployerId: 'string', JournalLineId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/JournalLine/:JournalLineId/Tag/:TagId',
    sValidator('param', type({ EmployerId: 'string', JournalLineId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/JournalLine/:JournalLineId/Tag/:TagId',
    sValidator('param', type({ EmployerId: 'string', JournalLineId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/JournalLine/:JournalLineId/Tag/:TagId',
    sValidator('param', type({ EmployerId: 'string', JournalLineId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/JournalLine/:JournalLineId/Tags',
    sValidator('param', type({ EmployerId: 'string', JournalLineId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/JournalLines',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/JournalLines/Tag/:TagId',
    sValidator('param', type({ EmployerId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/JournalLines/Tags',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/NominalCode/:NominalCodeId',
    sValidator('param', type({ EmployerId: 'string', NominalCodeId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/NominalCode/:NominalCodeId',
    sValidator('param', type({ EmployerId: 'string', NominalCodeId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', NominalCodeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/NominalCode/:NominalCodeId',
    sValidator('param', type({ EmployerId: 'string', NominalCodeId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/NominalCode/:NominalCodeId/PayCodes',
    sValidator('param', type({ EmployerId: 'string', NominalCodeId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/NominalCodes',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/NominalCodes',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', NominalCodeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCode/:PayCodeId',
    sValidator('param', type({ EmployerId: 'string', PayCodeId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/PayCode/:PayCodeId',
    sValidator('param', type({ EmployerId: 'string', PayCodeId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', PayCodeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PayCode/:PayCodeId',
    sValidator('param', type({ EmployerId: 'string', PayCodeId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId/PayCode/:PayCodeId',
    sValidator('param', type({ EmployerId: 'string', PayCodeId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', PayCodeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Revision/:RevisionNumber',
    sValidator(
      'param',
      type({ EmployerId: 'string', PayCodeId: 'string', RevisionNumber: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Revision/:RevisionNumber',
    sValidator(
      'param',
      type({ EmployerId: 'string', PayCodeId: 'string', RevisionNumber: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Revisions',
    sValidator('param', type({ EmployerId: 'string', PayCodeId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Tag/:TagId',
    sValidator('param', type({ EmployerId: 'string', PayCodeId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Tag/:TagId',
    sValidator('param', type({ EmployerId: 'string', PayCodeId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Tag/:TagId',
    sValidator('param', type({ EmployerId: 'string', PayCodeId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Tags',
    sValidator('param', type({ EmployerId: 'string', PayCodeId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCode/:PayCodeId/:EffectiveDate',
    sValidator(
      'param',
      type({
        EmployerId: 'string',
        PayCodeId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PayCode/:PayCodeId/:EffectiveDate',
    sValidator(
      'param',
      type({
        EmployerId: 'string',
        PayCodeId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCodes',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/PayCodes',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', PayCodeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCodes/Tag/:TagId',
    sValidator('param', type({ EmployerId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCodes/Tags',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCodes/:EffectiveDate',
    sValidator(
      'param',
      type({
        EmployerId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId',
    sValidator('param', type({ EmployerId: 'string', PayScheduleId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId',
    sValidator('param', type({ EmployerId: 'string', PayScheduleId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', PayScheduleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId',
    sValidator('param', type({ EmployerId: 'string', PayScheduleId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/Employees',
    sValidator('param', type({ EmployerId: 'string', PayScheduleId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/Employees/:EffectiveDate',
    sValidator(
      'param',
      type({
        EmployerId: 'string',
        PayScheduleId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId',
    sValidator(
      'param',
      type({ EmployerId: 'string', PayScheduleId: 'string', PayRunId: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId',
    sValidator(
      'param',
      type({ EmployerId: 'string', PayScheduleId: 'string', PayRunId: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/AEAssessments',
    sValidator(
      'param',
      type({ EmployerId: 'string', PayScheduleId: 'string', PayRunId: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Commentaries',
    sValidator(
      'param',
      type({ EmployerId: 'string', PayScheduleId: 'string', PayRunId: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Employee/:EmployeeId',
    sValidator(
      'param',
      type({
        EmployerId: 'string',
        PayScheduleId: 'string',
        PayRunId: 'string',
        EmployeeId: 'string',
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Employee/:EmployeeId/Commentary',
    sValidator(
      'param',
      type({
        EmployerId: 'string',
        PayScheduleId: 'string',
        PayRunId: 'string',
        EmployeeId: 'string',
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Employees',
    sValidator(
      'param',
      type({ EmployerId: 'string', PayScheduleId: 'string', PayRunId: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/JournalLines',
    sValidator(
      'param',
      type({ EmployerId: 'string', PayScheduleId: 'string', PayRunId: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/PayLines',
    sValidator(
      'param',
      type({ EmployerId: 'string', PayScheduleId: 'string', PayRunId: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/ReportLines',
    sValidator(
      'param',
      type({ EmployerId: 'string', PayScheduleId: 'string', PayRunId: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Tag/:TagId',
    sValidator(
      'param',
      type({ EmployerId: 'string', PayScheduleId: 'string', PayRunId: 'string', TagId: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Tag/:TagId',
    sValidator(
      'param',
      type({ EmployerId: 'string', PayScheduleId: 'string', PayRunId: 'string', TagId: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Tag/:TagId',
    sValidator(
      'param',
      type({ EmployerId: 'string', PayScheduleId: 'string', PayRunId: 'string', TagId: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Tags',
    sValidator(
      'param',
      type({ EmployerId: 'string', PayScheduleId: 'string', PayRunId: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRuns',
    sValidator('param', type({ EmployerId: 'string', PayScheduleId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRuns/Tag/:TagId',
    sValidator('param', type({ EmployerId: 'string', PayScheduleId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRuns/Tags',
    sValidator('param', type({ EmployerId: 'string', PayScheduleId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/Tag/:TagId',
    sValidator('param', type({ EmployerId: 'string', PayScheduleId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/Tag/:TagId',
    sValidator('param', type({ EmployerId: 'string', PayScheduleId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/Tag/:TagId',
    sValidator('param', type({ EmployerId: 'string', PayScheduleId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/Tags',
    sValidator('param', type({ EmployerId: 'string', PayScheduleId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedules',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/PaySchedules',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', PayScheduleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedules/Tag/:TagId',
    sValidator('param', type({ EmployerId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedules/Tags',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Pension/:PensionId',
    sValidator('param', type({ EmployerId: 'string', PensionId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Pension/:PensionId',
    sValidator('param', type({ EmployerId: 'string', PensionId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', PensionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Pension/:PensionId',
    sValidator('param', type({ EmployerId: 'string', PensionId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId/Pension/:PensionId',
    sValidator('param', type({ EmployerId: 'string', PensionId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', PensionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Pension/:PensionId/Revision/:RevisionNumber',
    sValidator(
      'param',
      type({ EmployerId: 'string', PensionId: 'string', RevisionNumber: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Pension/:PensionId/Revision/:RevisionNumber',
    sValidator(
      'param',
      type({ EmployerId: 'string', PensionId: 'string', RevisionNumber: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Pension/:PensionId/Revisions',
    sValidator('param', type({ EmployerId: 'string', PensionId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Pension/:PensionId/:EffectiveDate',
    sValidator(
      'param',
      type({
        EmployerId: 'string',
        PensionId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Pension/:PensionId/:EffectiveDate',
    sValidator(
      'param',
      type({
        EmployerId: 'string',
        PensionId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Pensions',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/Pensions',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', PensionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Pensions/:EffectiveDate',
    sValidator(
      'param',
      type({
        EmployerId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ReportLine/:ReportLineId',
    sValidator('param', type({ EmployerId: 'string', ReportLineId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ReportLines',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ReportingInstruction/:ReportingInstructionId',
    sValidator('param', type({ EmployerId: 'string', ReportingInstructionId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/ReportingInstruction/:ReportingInstructionId',
    sValidator('param', type({ EmployerId: 'string', ReportingInstructionId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', ReportingInstructionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/ReportingInstruction/:ReportingInstructionId',
    sValidator('param', type({ EmployerId: 'string', ReportingInstructionId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ReportingInstructions',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/ReportingInstructions',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', ReportingInstructionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Revision/:RevisionNumber',
    sValidator('param', type({ EmployerId: 'string', RevisionNumber: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Revision/:RevisionNumber',
    sValidator('param', type({ EmployerId: 'string', RevisionNumber: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Revision/:RevisionNumber/Summary',
    sValidator('param', type({ EmployerId: 'string', RevisionNumber: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Revisions',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Revisions/Summary',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId',
    sValidator('param', type({ EmployerId: 'string', RtiTransactionId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId',
    sValidator('param', type({ EmployerId: 'string', RtiTransactionId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId/Summary',
    sValidator('param', type({ EmployerId: 'string', RtiTransactionId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId/Tag/:TagId',
    sValidator(
      'param',
      type({ EmployerId: 'string', RtiTransactionId: 'string', TagId: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId/Tag/:TagId',
    sValidator(
      'param',
      type({ EmployerId: 'string', RtiTransactionId: 'string', TagId: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId/Tag/:TagId',
    sValidator(
      'param',
      type({ EmployerId: 'string', RtiTransactionId: 'string', TagId: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId/Tags',
    sValidator('param', type({ EmployerId: 'string', RtiTransactionId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/RtiTransactions',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/RtiTransactions/Summary',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/RtiTransactions/Tag/:TagId',
    sValidator('param', type({ EmployerId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/RtiTransactions/Tags',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Secret/:SecretId',
    sValidator('param', type({ EmployerId: 'string', SecretId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Secret/:SecretId',
    sValidator('param', type({ EmployerId: 'string', SecretId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Secret/:SecretId',
    sValidator('param', type({ EmployerId: 'string', SecretId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Secrets',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/Secrets',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId',
    sValidator('param', type({ EmployerId: 'string', SubContractorId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/SubContractor/:SubContractorId',
    sValidator('param', type({ EmployerId: 'string', SubContractorId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', SubContractorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId',
    sValidator('param', type({ EmployerId: 'string', SubContractorId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId/SubContractor/:SubContractorId',
    sValidator('param', type({ EmployerId: 'string', SubContractorId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', SubContractorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId',
    sValidator(
      'param',
      type({ EmployerId: 'string', SubContractorId: 'string', CisInstructionId: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId',
    sValidator(
      'param',
      type({ EmployerId: 'string', SubContractorId: 'string', CisInstructionId: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', CisInstructionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId',
    sValidator(
      'param',
      type({ EmployerId: 'string', SubContractorId: 'string', CisInstructionId: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId',
    sValidator(
      'param',
      type({ EmployerId: 'string', SubContractorId: 'string', CisInstructionId: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId/Tag/:TagId',
    sValidator(
      'param',
      type({
        EmployerId: 'string',
        SubContractorId: 'string',
        CisInstructionId: 'string',
        TagId: 'string',
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId/Tag/:TagId',
    sValidator(
      'param',
      type({
        EmployerId: 'string',
        SubContractorId: 'string',
        CisInstructionId: 'string',
        TagId: 'string',
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId/Tag/:TagId',
    sValidator(
      'param',
      type({
        EmployerId: 'string',
        SubContractorId: 'string',
        CisInstructionId: 'string',
        TagId: 'string',
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId/Tags',
    sValidator(
      'param',
      type({ EmployerId: 'string', SubContractorId: 'string', CisInstructionId: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstructions',
    sValidator('param', type({ EmployerId: 'string', SubContractorId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstructions',
    sValidator('param', type({ EmployerId: 'string', SubContractorId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', CisInstructionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstructions/Tag/:TagId',
    sValidator('param', type({ EmployerId: 'string', SubContractorId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstructions/Tags',
    sValidator('param', type({ EmployerId: 'string', SubContractorId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId',
    sValidator(
      'param',
      type({ EmployerId: 'string', SubContractorId: 'string', CisLineId: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId',
    sValidator(
      'param',
      type({ EmployerId: 'string', SubContractorId: 'string', CisLineId: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId/Tag/:TagId',
    sValidator(
      'param',
      type({
        EmployerId: 'string',
        SubContractorId: 'string',
        CisLineId: 'string',
        TagId: 'string',
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId/Tag/:TagId',
    sValidator(
      'param',
      type({
        EmployerId: 'string',
        SubContractorId: 'string',
        CisLineId: 'string',
        TagId: 'string',
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId/Tag/:TagId',
    sValidator(
      'param',
      type({
        EmployerId: 'string',
        SubContractorId: 'string',
        CisLineId: 'string',
        TagId: 'string',
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId/Tags',
    sValidator(
      'param',
      type({ EmployerId: 'string', SubContractorId: 'string', CisLineId: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLines',
    sValidator('param', type({ EmployerId: 'string', SubContractorId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLines/Tag/:TagId',
    sValidator('param', type({ EmployerId: 'string', SubContractorId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLines/Tags',
    sValidator('param', type({ EmployerId: 'string', SubContractorId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/JournalLines',
    sValidator('param', type({ EmployerId: 'string', SubContractorId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Revision/:RevisionNumber',
    sValidator(
      'param',
      type({ EmployerId: 'string', SubContractorId: 'string', RevisionNumber: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Revision/:RevisionNumber',
    sValidator(
      'param',
      type({ EmployerId: 'string', SubContractorId: 'string', RevisionNumber: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Revisions',
    sValidator('param', type({ EmployerId: 'string', SubContractorId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tag/:TagId',
    sValidator('param', type({ EmployerId: 'string', SubContractorId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tag/:TagId',
    sValidator('param', type({ EmployerId: 'string', SubContractorId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tag/:TagId',
    sValidator('param', type({ EmployerId: 'string', SubContractorId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tag/:TagId/:EffectiveDate',
    sValidator(
      'param',
      type({
        EmployerId: 'string',
        SubContractorId: 'string',
        TagId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tags',
    sValidator('param', type({ EmployerId: 'string', SubContractorId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tags/:EffectiveDate',
    sValidator(
      'param',
      type({
        EmployerId: 'string',
        SubContractorId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/:EffectiveDate',
    sValidator(
      'param',
      type({
        EmployerId: 'string',
        SubContractorId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/:EffectiveDate',
    sValidator(
      'param',
      type({
        EmployerId: 'string',
        SubContractorId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractors',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/SubContractors',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    sValidator('json', SubContractorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractors/Tag/:TagId',
    sValidator('param', type({ EmployerId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractors/Tags',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractors/:EffectiveDate',
    sValidator(
      'param',
      type({
        EmployerId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Summary',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Tag/:TagId',
    sValidator('param', type({ EmployerId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Tag/:TagId',
    sValidator('param', type({ EmployerId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Tag/:TagId',
    sValidator('param', type({ EmployerId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Tag/:TagId/:EffectiveDate',
    sValidator(
      'param',
      type({
        EmployerId: 'string',
        TagId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Tags',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Tags/:EffectiveDate',
    sValidator(
      'param',
      type({
        EmployerId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId',
    sValidator('param', type({ EmployerId: 'string', ThirdPartyTransactionId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId',
    sValidator('param', type({ EmployerId: 'string', ThirdPartyTransactionId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId/Tag/:TagId',
    sValidator(
      'param',
      type({ EmployerId: 'string', ThirdPartyTransactionId: 'string', TagId: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId/Tag/:TagId',
    sValidator(
      'param',
      type({ EmployerId: 'string', ThirdPartyTransactionId: 'string', TagId: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId/Tag/:TagId',
    sValidator(
      'param',
      type({ EmployerId: 'string', ThirdPartyTransactionId: 'string', TagId: 'string' }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId/Tags',
    sValidator('param', type({ EmployerId: 'string', ThirdPartyTransactionId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ThirdPartyTransactions',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ThirdPartyTransactions/Tag/:TagId',
    sValidator('param', type({ EmployerId: 'string', TagId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ThirdPartyTransactions/Tags',
    sValidator('param', type({ EmployerId: 'string' })),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/:EffectiveDate',
    sValidator(
      'param',
      type({
        EmployerId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/:EffectiveDate',
    sValidator(
      'param',
      type({
        EmployerId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/:EffectiveDate/Summary',
    sValidator(
      'param',
      type({
        EmployerId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator('header', type({ authorization: 'string', 'api-version': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

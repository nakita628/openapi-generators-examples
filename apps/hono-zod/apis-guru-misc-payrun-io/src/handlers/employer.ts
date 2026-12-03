import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    sValidator('json', EmployerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    sValidator('json', EmployerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId',
    sValidator('param', z.object({ EmployerId: z.string(), CisLineTypeId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId',
    sValidator('param', z.object({ EmployerId: z.string(), CisLineTypeId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    sValidator('json', CisLineTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId',
    sValidator('param', z.object({ EmployerId: z.string(), CisLineTypeId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId/Tag/:TagId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), CisLineTypeId: z.string(), TagId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId/Tag/:TagId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), CisLineTypeId: z.string(), TagId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId/Tag/:TagId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), CisLineTypeId: z.string(), TagId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/CisLineType/:CisLineTypeId/Tags',
    sValidator('param', z.object({ EmployerId: z.string(), CisLineTypeId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/CisLineTypes',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/CisLineTypes',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    sValidator('json', CisLineTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/CisLineTypes/Tag/:TagId',
    sValidator('param', z.object({ EmployerId: z.string(), TagId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/CisLineTypes/Tags',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/CisTransaction/:CisTransactionId',
    sValidator('param', z.object({ EmployerId: z.string(), CisTransactionId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/CisTransaction/:CisTransactionId',
    sValidator('param', z.object({ EmployerId: z.string(), CisTransactionId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/CisTransactions',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/DpsMessage/:DpsMessageId',
    sValidator('param', z.object({ EmployerId: z.string(), DpsMessageId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/DpsMessage/:DpsMessageId',
    sValidator('param', z.object({ EmployerId: z.string(), DpsMessageId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/DpsMessage/:DpsMessageId',
    sValidator('param', z.object({ EmployerId: z.string(), DpsMessageId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId/DpsMessage/:DpsMessageId',
    sValidator('param', z.object({ EmployerId: z.string(), DpsMessageId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/DpsMessages',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/DpsMessages',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId',
    sValidator('param', z.object({ EmployerId: z.string(), EmployeeId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId',
    sValidator('param', z.object({ EmployerId: z.string(), EmployeeId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    sValidator('json', EmployeeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId',
    sValidator('param', z.object({ EmployerId: z.string(), EmployeeId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId/Employee/:EmployeeId',
    sValidator('param', z.object({ EmployerId: z.string(), EmployeeId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    sValidator('json', EmployeeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/AEAssessment/:AEAssessmentId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), AEAssessmentId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId/AEAssessment/:AEAssessmentId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), AEAssessmentId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    sValidator('json', AEAssessmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/AEAssessment/:AEAssessmentId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), AEAssessmentId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/AEAssessments',
    sValidator('param', z.object({ EmployerId: z.string(), EmployeeId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/Employee/:EmployeeId/AEAssessments',
    sValidator('param', z.object({ EmployerId: z.string(), EmployeeId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    sValidator('json', AEAssessmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Commentaries',
    sValidator('param', z.object({ EmployerId: z.string(), EmployeeId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Commentary/:CommentaryId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), CommentaryId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/JournalLines',
    sValidator('param', z.object({ EmployerId: z.string(), EmployeeId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), PayInstructionId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), PayInstructionId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    sValidator('json', PayInstructionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), PayInstructionId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), PayInstructionId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    sValidator('json', PayInstructionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId/Tag/:TagId',
    sValidator(
      'param',
      z.object({
        EmployerId: z.string(),
        EmployeeId: z.string(),
        PayInstructionId: z.string(),
        TagId: z.string(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId/Tag/:TagId',
    sValidator(
      'param',
      z.object({
        EmployerId: z.string(),
        EmployeeId: z.string(),
        PayInstructionId: z.string(),
        TagId: z.string(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId/Tag/:TagId',
    sValidator(
      'param',
      z.object({
        EmployerId: z.string(),
        EmployeeId: z.string(),
        PayInstructionId: z.string(),
        TagId: z.string(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstruction/:PayInstructionId/Tags',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), PayInstructionId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstructions',
    sValidator('param', z.object({ EmployerId: z.string(), EmployeeId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstructions',
    sValidator('param', z.object({ EmployerId: z.string(), EmployeeId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    sValidator('json', PayInstructionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstructions/Tag/:TagId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), TagId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayInstructions/Tags',
    sValidator('param', z.object({ EmployerId: z.string(), EmployeeId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLine/:PayLineId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), PayLineId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLine/:PayLineId/Tag/:TagId',
    sValidator(
      'param',
      z.object({
        EmployerId: z.string(),
        EmployeeId: z.string(),
        PayLineId: z.string(),
        TagId: z.string(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLine/:PayLineId/Tag/:TagId',
    sValidator(
      'param',
      z.object({
        EmployerId: z.string(),
        EmployeeId: z.string(),
        PayLineId: z.string(),
        TagId: z.string(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLine/:PayLineId/Tag/:TagId',
    sValidator(
      'param',
      z.object({
        EmployerId: z.string(),
        EmployeeId: z.string(),
        PayLineId: z.string(),
        TagId: z.string(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLine/:PayLineId/Tags',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), PayLineId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLines',
    sValidator('param', z.object({ EmployerId: z.string(), EmployeeId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLines/Tag/:TagId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), TagId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayLines/Tags',
    sValidator('param', z.object({ EmployerId: z.string(), EmployeeId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/PayRuns',
    sValidator('param', z.object({ EmployerId: z.string(), EmployeeId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Revision/:RevisionNumber',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), RevisionNumber: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/Revision/:RevisionNumber',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), RevisionNumber: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Revision/:RevisionNumber/Summary',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), RevisionNumber: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Revisions',
    sValidator('param', z.object({ EmployerId: z.string(), EmployeeId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Revisions/Summary',
    sValidator('param', z.object({ EmployerId: z.string(), EmployeeId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Secret/:SecretId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), SecretId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId/Secret/:SecretId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), SecretId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/Secret/:SecretId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), SecretId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Secrets',
    sValidator('param', z.object({ EmployerId: z.string(), EmployeeId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/Employee/:EmployeeId/Secrets',
    sValidator('param', z.object({ EmployerId: z.string(), EmployeeId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Summary',
    sValidator('param', z.object({ EmployerId: z.string(), EmployeeId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Tag/:TagId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), TagId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Employee/:EmployeeId/Tag/:TagId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), TagId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/Tag/:TagId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), TagId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Tag/:TagId/:EffectiveDate',
    sValidator(
      'param',
      z.object({
        EmployerId: z.string(),
        EmployeeId: z.string(),
        TagId: z.string(),
        EffectiveDate: z.iso.date(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Tags',
    sValidator('param', z.object({ EmployerId: z.string(), EmployeeId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/Tags/:EffectiveDate',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), EffectiveDate: z.iso.date() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/:EffectiveDate',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), EffectiveDate: z.iso.date() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Employee/:EmployeeId/:EffectiveDate',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), EffectiveDate: z.iso.date() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employee/:EmployeeId/:EffectiveDate/Summary',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), EmployeeId: z.string(), EffectiveDate: z.iso.date() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employees',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/Employees',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    sValidator('json', EmployeeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employees/Summary',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employees/Tag/:TagId',
    sValidator('param', z.object({ EmployerId: z.string(), TagId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employees/Tags',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employees/:EffectiveDate',
    sValidator('param', z.object({ EmployerId: z.string(), EffectiveDate: z.iso.date() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Employees/:EffectiveDate/Summary',
    sValidator('param', z.object({ EmployerId: z.string(), EffectiveDate: z.iso.date() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId',
    sValidator('param', z.object({ EmployerId: z.string(), HolidaySchemeId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId',
    sValidator('param', z.object({ EmployerId: z.string(), HolidaySchemeId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    sValidator('json', HolidaySchemeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId',
    sValidator('param', z.object({ EmployerId: z.string(), HolidaySchemeId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId',
    sValidator('param', z.object({ EmployerId: z.string(), HolidaySchemeId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    sValidator('json', HolidaySchemeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Revision/:RevisionNumber',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), HolidaySchemeId: z.string(), RevisionNumber: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Revision/:RevisionNumber',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), HolidaySchemeId: z.string(), RevisionNumber: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Revisions',
    sValidator('param', z.object({ EmployerId: z.string(), HolidaySchemeId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tag/:TagId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), HolidaySchemeId: z.string(), TagId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tag/:TagId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), HolidaySchemeId: z.string(), TagId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tag/:TagId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), HolidaySchemeId: z.string(), TagId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tag/:TagId/:EffectiveDate',
    sValidator(
      'param',
      z.object({
        EmployerId: z.string(),
        HolidaySchemeId: z.string(),
        TagId: z.string(),
        EffectiveDate: z.iso.date(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tags',
    sValidator('param', z.object({ EmployerId: z.string(), HolidaySchemeId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/Tags/:EffectiveDate',
    sValidator(
      'param',
      z.object({
        EmployerId: z.string(),
        HolidaySchemeId: z.string(),
        EffectiveDate: z.iso.date(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/:EffectiveDate',
    sValidator(
      'param',
      z.object({
        EmployerId: z.string(),
        HolidaySchemeId: z.string(),
        EffectiveDate: z.iso.date(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/HolidayScheme/:HolidaySchemeId/:EffectiveDate',
    sValidator(
      'param',
      z.object({
        EmployerId: z.string(),
        HolidaySchemeId: z.string(),
        EffectiveDate: z.iso.date(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidaySchemes',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/HolidaySchemes',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    sValidator('json', HolidaySchemeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidaySchemes/Tag/:TagId',
    sValidator('param', z.object({ EmployerId: z.string(), TagId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidaySchemes/Tags',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/HolidaySchemes/:EffectiveDate',
    sValidator('param', z.object({ EmployerId: z.string(), EffectiveDate: z.iso.date() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/JournalInstruction/:JournalInstructionId',
    sValidator('param', z.object({ EmployerId: z.string(), JournalInstructionId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/JournalInstruction/:JournalInstructionId',
    sValidator('param', z.object({ EmployerId: z.string(), JournalInstructionId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/JournalInstruction/:JournalInstructionId',
    sValidator('param', z.object({ EmployerId: z.string(), JournalInstructionId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/JournalInstructions',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/JournalInstructions',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/JournalLine/:JournalLineId',
    sValidator('param', z.object({ EmployerId: z.string(), JournalLineId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/JournalLine/:JournalLineId/Tag/:TagId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), JournalLineId: z.string(), TagId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/JournalLine/:JournalLineId/Tag/:TagId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), JournalLineId: z.string(), TagId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/JournalLine/:JournalLineId/Tag/:TagId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), JournalLineId: z.string(), TagId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/JournalLine/:JournalLineId/Tags',
    sValidator('param', z.object({ EmployerId: z.string(), JournalLineId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/JournalLines',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/JournalLines/Tag/:TagId',
    sValidator('param', z.object({ EmployerId: z.string(), TagId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/JournalLines/Tags',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/NominalCode/:NominalCodeId',
    sValidator('param', z.object({ EmployerId: z.string(), NominalCodeId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/NominalCode/:NominalCodeId',
    sValidator('param', z.object({ EmployerId: z.string(), NominalCodeId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    sValidator('json', NominalCodeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/NominalCode/:NominalCodeId',
    sValidator('param', z.object({ EmployerId: z.string(), NominalCodeId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/NominalCode/:NominalCodeId/PayCodes',
    sValidator('param', z.object({ EmployerId: z.string(), NominalCodeId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/NominalCodes',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/NominalCodes',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    sValidator('json', NominalCodeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCode/:PayCodeId',
    sValidator('param', z.object({ EmployerId: z.string(), PayCodeId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/PayCode/:PayCodeId',
    sValidator('param', z.object({ EmployerId: z.string(), PayCodeId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    sValidator('json', PayCodeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PayCode/:PayCodeId',
    sValidator('param', z.object({ EmployerId: z.string(), PayCodeId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId/PayCode/:PayCodeId',
    sValidator('param', z.object({ EmployerId: z.string(), PayCodeId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    sValidator('json', PayCodeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Revision/:RevisionNumber',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), PayCodeId: z.string(), RevisionNumber: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Revision/:RevisionNumber',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), PayCodeId: z.string(), RevisionNumber: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Revisions',
    sValidator('param', z.object({ EmployerId: z.string(), PayCodeId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Tag/:TagId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), PayCodeId: z.string(), TagId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Tag/:TagId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), PayCodeId: z.string(), TagId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Tag/:TagId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), PayCodeId: z.string(), TagId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCode/:PayCodeId/Tags',
    sValidator('param', z.object({ EmployerId: z.string(), PayCodeId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCode/:PayCodeId/:EffectiveDate',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), PayCodeId: z.string(), EffectiveDate: z.iso.date() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PayCode/:PayCodeId/:EffectiveDate',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), PayCodeId: z.string(), EffectiveDate: z.iso.date() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCodes',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/PayCodes',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    sValidator('json', PayCodeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCodes/Tag/:TagId',
    sValidator('param', z.object({ EmployerId: z.string(), TagId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCodes/Tags',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PayCodes/:EffectiveDate',
    sValidator('param', z.object({ EmployerId: z.string(), EffectiveDate: z.iso.date() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId',
    sValidator('param', z.object({ EmployerId: z.string(), PayScheduleId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId',
    sValidator('param', z.object({ EmployerId: z.string(), PayScheduleId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    sValidator('json', PayScheduleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId',
    sValidator('param', z.object({ EmployerId: z.string(), PayScheduleId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/Employees',
    sValidator('param', z.object({ EmployerId: z.string(), PayScheduleId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/Employees/:EffectiveDate',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), PayScheduleId: z.string(), EffectiveDate: z.iso.date() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), PayScheduleId: z.string(), PayRunId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), PayScheduleId: z.string(), PayRunId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/AEAssessments',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), PayScheduleId: z.string(), PayRunId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Commentaries',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), PayScheduleId: z.string(), PayRunId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Employee/:EmployeeId',
    sValidator(
      'param',
      z.object({
        EmployerId: z.string(),
        PayScheduleId: z.string(),
        PayRunId: z.string(),
        EmployeeId: z.string(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Employee/:EmployeeId/Commentary',
    sValidator(
      'param',
      z.object({
        EmployerId: z.string(),
        PayScheduleId: z.string(),
        PayRunId: z.string(),
        EmployeeId: z.string(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Employees',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), PayScheduleId: z.string(), PayRunId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/JournalLines',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), PayScheduleId: z.string(), PayRunId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/PayLines',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), PayScheduleId: z.string(), PayRunId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/ReportLines',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), PayScheduleId: z.string(), PayRunId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Tag/:TagId',
    sValidator(
      'param',
      z.object({
        EmployerId: z.string(),
        PayScheduleId: z.string(),
        PayRunId: z.string(),
        TagId: z.string(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Tag/:TagId',
    sValidator(
      'param',
      z.object({
        EmployerId: z.string(),
        PayScheduleId: z.string(),
        PayRunId: z.string(),
        TagId: z.string(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Tag/:TagId',
    sValidator(
      'param',
      z.object({
        EmployerId: z.string(),
        PayScheduleId: z.string(),
        PayRunId: z.string(),
        TagId: z.string(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRun/:PayRunId/Tags',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), PayScheduleId: z.string(), PayRunId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRuns',
    sValidator('param', z.object({ EmployerId: z.string(), PayScheduleId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRuns/Tag/:TagId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), PayScheduleId: z.string(), TagId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/PayRuns/Tags',
    sValidator('param', z.object({ EmployerId: z.string(), PayScheduleId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/Tag/:TagId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), PayScheduleId: z.string(), TagId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/Tag/:TagId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), PayScheduleId: z.string(), TagId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/Tag/:TagId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), PayScheduleId: z.string(), TagId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedule/:PayScheduleId/Tags',
    sValidator('param', z.object({ EmployerId: z.string(), PayScheduleId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedules',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/PaySchedules',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    sValidator('json', PayScheduleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedules/Tag/:TagId',
    sValidator('param', z.object({ EmployerId: z.string(), TagId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/PaySchedules/Tags',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Pension/:PensionId',
    sValidator('param', z.object({ EmployerId: z.string(), PensionId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Pension/:PensionId',
    sValidator('param', z.object({ EmployerId: z.string(), PensionId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    sValidator('json', PensionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Pension/:PensionId',
    sValidator('param', z.object({ EmployerId: z.string(), PensionId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId/Pension/:PensionId',
    sValidator('param', z.object({ EmployerId: z.string(), PensionId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    sValidator('json', PensionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Pension/:PensionId/Revision/:RevisionNumber',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), PensionId: z.string(), RevisionNumber: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Pension/:PensionId/Revision/:RevisionNumber',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), PensionId: z.string(), RevisionNumber: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Pension/:PensionId/Revisions',
    sValidator('param', z.object({ EmployerId: z.string(), PensionId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Pension/:PensionId/:EffectiveDate',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), PensionId: z.string(), EffectiveDate: z.iso.date() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Pension/:PensionId/:EffectiveDate',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), PensionId: z.string(), EffectiveDate: z.iso.date() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Pensions',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/Pensions',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    sValidator('json', PensionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Pensions/:EffectiveDate',
    sValidator('param', z.object({ EmployerId: z.string(), EffectiveDate: z.iso.date() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ReportLine/:ReportLineId',
    sValidator('param', z.object({ EmployerId: z.string(), ReportLineId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ReportLines',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ReportingInstruction/:ReportingInstructionId',
    sValidator('param', z.object({ EmployerId: z.string(), ReportingInstructionId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/ReportingInstruction/:ReportingInstructionId',
    sValidator('param', z.object({ EmployerId: z.string(), ReportingInstructionId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    sValidator('json', ReportingInstructionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/ReportingInstruction/:ReportingInstructionId',
    sValidator('param', z.object({ EmployerId: z.string(), ReportingInstructionId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ReportingInstructions',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/ReportingInstructions',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    sValidator('json', ReportingInstructionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Revision/:RevisionNumber',
    sValidator('param', z.object({ EmployerId: z.string(), RevisionNumber: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Revision/:RevisionNumber',
    sValidator('param', z.object({ EmployerId: z.string(), RevisionNumber: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Revision/:RevisionNumber/Summary',
    sValidator('param', z.object({ EmployerId: z.string(), RevisionNumber: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Revisions',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Revisions/Summary',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId',
    sValidator('param', z.object({ EmployerId: z.string(), RtiTransactionId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId',
    sValidator('param', z.object({ EmployerId: z.string(), RtiTransactionId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId/Summary',
    sValidator('param', z.object({ EmployerId: z.string(), RtiTransactionId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId/Tag/:TagId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), RtiTransactionId: z.string(), TagId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId/Tag/:TagId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), RtiTransactionId: z.string(), TagId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId/Tag/:TagId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), RtiTransactionId: z.string(), TagId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/RtiTransaction/:RtiTransactionId/Tags',
    sValidator('param', z.object({ EmployerId: z.string(), RtiTransactionId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/RtiTransactions',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/RtiTransactions/Summary',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/RtiTransactions/Tag/:TagId',
    sValidator('param', z.object({ EmployerId: z.string(), TagId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/RtiTransactions/Tags',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Secret/:SecretId',
    sValidator('param', z.object({ EmployerId: z.string(), SecretId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Secret/:SecretId',
    sValidator('param', z.object({ EmployerId: z.string(), SecretId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Secret/:SecretId',
    sValidator('param', z.object({ EmployerId: z.string(), SecretId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Secrets',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/Secrets',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId',
    sValidator('param', z.object({ EmployerId: z.string(), SubContractorId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/SubContractor/:SubContractorId',
    sValidator('param', z.object({ EmployerId: z.string(), SubContractorId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    sValidator('json', SubContractorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId',
    sValidator('param', z.object({ EmployerId: z.string(), SubContractorId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId/SubContractor/:SubContractorId',
    sValidator('param', z.object({ EmployerId: z.string(), SubContractorId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    sValidator('json', SubContractorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId',
    sValidator(
      'param',
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        CisInstructionId: z.string(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId',
    sValidator(
      'param',
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        CisInstructionId: z.string(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    sValidator('json', CisInstructionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId',
    sValidator(
      'param',
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        CisInstructionId: z.string(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId',
    sValidator(
      'param',
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        CisInstructionId: z.string(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId/Tag/:TagId',
    sValidator(
      'param',
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        CisInstructionId: z.string(),
        TagId: z.string(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId/Tag/:TagId',
    sValidator(
      'param',
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        CisInstructionId: z.string(),
        TagId: z.string(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId/Tag/:TagId',
    sValidator(
      'param',
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        CisInstructionId: z.string(),
        TagId: z.string(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstruction/:CisInstructionId/Tags',
    sValidator(
      'param',
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        CisInstructionId: z.string(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstructions',
    sValidator('param', z.object({ EmployerId: z.string(), SubContractorId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstructions',
    sValidator('param', z.object({ EmployerId: z.string(), SubContractorId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    sValidator('json', CisInstructionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstructions/Tag/:TagId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), SubContractorId: z.string(), TagId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisInstructions/Tags',
    sValidator('param', z.object({ EmployerId: z.string(), SubContractorId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), SubContractorId: z.string(), CisLineId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), SubContractorId: z.string(), CisLineId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId/Tag/:TagId',
    sValidator(
      'param',
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        CisLineId: z.string(),
        TagId: z.string(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId/Tag/:TagId',
    sValidator(
      'param',
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        CisLineId: z.string(),
        TagId: z.string(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId/Tag/:TagId',
    sValidator(
      'param',
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        CisLineId: z.string(),
        TagId: z.string(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLine/:CisLineId/Tags',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), SubContractorId: z.string(), CisLineId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLines',
    sValidator('param', z.object({ EmployerId: z.string(), SubContractorId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLines/Tag/:TagId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), SubContractorId: z.string(), TagId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/CisLines/Tags',
    sValidator('param', z.object({ EmployerId: z.string(), SubContractorId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/JournalLines',
    sValidator('param', z.object({ EmployerId: z.string(), SubContractorId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Revision/:RevisionNumber',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), SubContractorId: z.string(), RevisionNumber: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Revision/:RevisionNumber',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), SubContractorId: z.string(), RevisionNumber: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Revisions',
    sValidator('param', z.object({ EmployerId: z.string(), SubContractorId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tag/:TagId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), SubContractorId: z.string(), TagId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tag/:TagId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), SubContractorId: z.string(), TagId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tag/:TagId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), SubContractorId: z.string(), TagId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tag/:TagId/:EffectiveDate',
    sValidator(
      'param',
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        TagId: z.string(),
        EffectiveDate: z.iso.date(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tags',
    sValidator('param', z.object({ EmployerId: z.string(), SubContractorId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/Tags/:EffectiveDate',
    sValidator(
      'param',
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        EffectiveDate: z.iso.date(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/:EffectiveDate',
    sValidator(
      'param',
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        EffectiveDate: z.iso.date(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/SubContractor/:SubContractorId/:EffectiveDate',
    sValidator(
      'param',
      z.object({
        EmployerId: z.string(),
        SubContractorId: z.string(),
        EffectiveDate: z.iso.date(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractors',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employer/:EmployerId/SubContractors',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    sValidator('json', SubContractorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractors/Tag/:TagId',
    sValidator('param', z.object({ EmployerId: z.string(), TagId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractors/Tags',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/SubContractors/:EffectiveDate',
    sValidator('param', z.object({ EmployerId: z.string(), EffectiveDate: z.iso.date() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Summary',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Tag/:TagId',
    sValidator('param', z.object({ EmployerId: z.string(), TagId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/Tag/:TagId',
    sValidator('param', z.object({ EmployerId: z.string(), TagId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/Tag/:TagId',
    sValidator('param', z.object({ EmployerId: z.string(), TagId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Tag/:TagId/:EffectiveDate',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), TagId: z.string(), EffectiveDate: z.iso.date() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Tags',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/Tags/:EffectiveDate',
    sValidator('param', z.object({ EmployerId: z.string(), EffectiveDate: z.iso.date() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId',
    sValidator('param', z.object({ EmployerId: z.string(), ThirdPartyTransactionId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId',
    sValidator('param', z.object({ EmployerId: z.string(), ThirdPartyTransactionId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId/Tag/:TagId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), ThirdPartyTransactionId: z.string(), TagId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId/Tag/:TagId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), ThirdPartyTransactionId: z.string(), TagId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId/Tag/:TagId',
    sValidator(
      'param',
      z.object({ EmployerId: z.string(), ThirdPartyTransactionId: z.string(), TagId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ThirdPartyTransaction/:ThirdPartyTransactionId/Tags',
    sValidator('param', z.object({ EmployerId: z.string(), ThirdPartyTransactionId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ThirdPartyTransactions',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ThirdPartyTransactions/Tag/:TagId',
    sValidator('param', z.object({ EmployerId: z.string(), TagId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/ThirdPartyTransactions/Tags',
    sValidator('param', z.object({ EmployerId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/:EffectiveDate',
    sValidator('param', z.object({ EmployerId: z.string(), EffectiveDate: z.iso.date() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employer/:EmployerId/:EffectiveDate',
    sValidator('param', z.object({ EmployerId: z.string(), EffectiveDate: z.iso.date() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employer/:EmployerId/:EffectiveDate/Summary',
    sValidator('param', z.object({ EmployerId: z.string(), EffectiveDate: z.iso.date() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

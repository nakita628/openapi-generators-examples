import { Elysia } from 'elysia'
import {
  DeductionLineSchema,
  DeductionTypeCalculationTypeSchema,
  EarningsLineSchema,
  EarningsRateCalculationTypeSchema,
  LeaveAccrualLineSchema,
  LeaveEarningsLineSchema,
  ManualTaxTypeSchema,
  PayOutTypeSchema,
  PayslipSchema,
  PayslipLinesSchema,
  PayslipObjectSchema,
  PayslipsSchema,
  ReimbursementLineSchema,
  SuperannuationCalculationTypeSchema,
  SuperannuationContributionTypeSchema,
  SuperannuationLineSchema,
  TaxLineSchema,
} from '../../components/schemas'
import { PayslipModel } from './model'

export const payslip = new Elysia()
  .model({
    DeductionLine: DeductionLineSchema,
    DeductionTypeCalculationType: DeductionTypeCalculationTypeSchema,
    EarningsLine: EarningsLineSchema,
    EarningsRateCalculationType: EarningsRateCalculationTypeSchema,
    LeaveAccrualLine: LeaveAccrualLineSchema,
    LeaveEarningsLine: LeaveEarningsLineSchema,
    ManualTaxType: ManualTaxTypeSchema,
    PayOutType: PayOutTypeSchema,
    Payslip: PayslipSchema,
    PayslipLines: PayslipLinesSchema,
    PayslipObject: PayslipObjectSchema,
    Payslips: PayslipsSchema,
    ReimbursementLine: ReimbursementLineSchema,
    SuperannuationCalculationType: SuperannuationCalculationTypeSchema,
    SuperannuationContributionType: SuperannuationContributionTypeSchema,
    SuperannuationLine: SuperannuationLineSchema,
    TaxLine: TaxLineSchema,
  })
  .get('/Payslip/:PayslipID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PayslipModel.getPayslipParams,
    headers: PayslipModel.getPayslipHeaders,
    response: { 200: 'PayslipObject' },
    detail: {
      tags: ['PayrollAu'],
      summary: 'Retrieves for a payslip by a unique payslip id',
      operationId: 'getPayslip',
      security: [{ OAuth2: ['payroll.payslip', 'payroll.payslip.read'] }],
    },
  })
  .post('/Payslip/:PayslipID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: PayslipModel.updatePayslipParams,
    headers: PayslipModel.updatePayslipHeaders,
    body: PayslipModel.updatePayslipBody,
    response: { 200: 'Payslips' },
    detail: {
      tags: ['PayrollAu'],
      summary: 'Updates a payslip',
      description: 'Update lines on a single payslips',
      operationId: 'updatePayslip',
      security: [{ OAuth2: ['payroll.payslip'] }],
    },
  })

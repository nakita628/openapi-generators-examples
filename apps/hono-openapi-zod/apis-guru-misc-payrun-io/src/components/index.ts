import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AEAssessmentSchema = z
  .object({
    AEAssessment: z
      .object({
        Age: z.int32().meta({ description: "The a e assessments' age" }).exactOptional(),
        AssessmentCode: z
          .enum(['Excluded', 'EligibleJobHolder', 'NonEligibleJobHolder', 'EntitledWorker'])
          .meta({ description: "The a e assessments' assessment code" })
          .exactOptional(),
        AssessmentDate: z.iso
          .date()
          .meta({ description: "The a e assessments' assessment date" })
          .exactOptional(),
        AssessmentEvent: z
          .enum([
            'NonEnrolmentEvent',
            'AutomaticEnrolment',
            'OptIn',
            'VoluntaryJoiner',
            'ContractualEnrolment',
          ])
          .meta({ description: "The a e assessments' assessment event" })
          .exactOptional(),
        AssessmentOverride: z
          .enum([
            'None',
            'OptOut',
            'OptIn',
            'VoluntaryJoiner',
            'ContractualPension',
            'CeasedMembership',
            'Leaver',
            'Excluded',
          ])
          .meta({ description: "The a e assessments' assessment override" })
          .exactOptional(),
        AssessmentResult: z
          .enum(['Inconclusive', 'NoChange', 'Enrol', 'Exit'])
          .meta({ description: "The a e assessments' assessment result" })
          .exactOptional(),
        IsMemberOfAlternativePensionScheme: z
          .boolean()
          .meta({ description: "The a e assessments' is member of alternative pension scheme" })
          .exactOptional(),
        OptOutWindowEndDate: z.iso
          .date()
          .meta({ description: "The a e assessments' opt out window end date" })
          .exactOptional(),
        QualifyingEarnings: z
          .number()
          .meta({ description: "The a e assessments' qualifying earnings" })
          .exactOptional(),
        ReenrolmentDate: z.iso
          .date()
          .meta({ description: "The a e assessments' reenrolment date" })
          .exactOptional(),
        StatePensionAge: z
          .int32()
          .meta({ description: "The a e assessments' state pension age" })
          .exactOptional(),
        StatePensionDate: z.iso
          .date()
          .meta({ description: "The a e assessments' state pension date" })
          .exactOptional(),
        TaxPeriod: z
          .int32()
          .meta({ description: "The a e assessments' tax period" })
          .exactOptional(),
        TaxYear: z.int32().meta({ description: "The a e assessments' tax year" }).exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'AEAssessment' })

export type AEAssessment = z.infer<typeof AEAssessmentSchema>

export const ApplicationSecretSchema = z.any().meta({ ref: 'ApplicationSecret' })

export type ApplicationSecret = z.infer<typeof ApplicationSecretSchema>

export const BatchItemBaseSchema = z
  .object({
    BatchItemBase: z
      .object({
        '@Href': z.string().meta({ description: "The batch item bases' href" }).exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'BatchItemBase' })

export type BatchItemBase = z.infer<typeof BatchItemBaseSchema>

export const BatchJobInstructionSchema = z
  .object({
    BatchJobInstruction: z
      .object({
        HoldingDate: z.iso
          .datetime({ offset: true })
          .meta({ description: "The batch job instructions' holding date" })
          .exactOptional(),
        Instructions: z
          .object({
            DELETE: z
              .array(
                z.object({
                  '@Href': z
                    .string()
                    .meta({ description: "The batch item bases' href" })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .meta({ description: "The batch job instructions' instructions" })
          .exactOptional(),
        ValidateOnly: z
          .boolean()
          .meta({ description: "The batch job instructions' validate only" })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'BatchJobInstruction' })

export type BatchJobInstruction = z.infer<typeof BatchJobInstructionSchema>

export const CisInstructionSchema = z
  .object({
    CisInstruction: z
      .object({
        CisLineTag: z
          .string()
          .meta({ description: "The cis instructions' cis line tag" })
          .exactOptional(),
        CisLineType: z
          .string()
          .meta({ description: "The cis instructions' cis line type" })
          .exactOptional(),
        Description: z
          .string()
          .meta({ description: "The cis instructions' description" })
          .exactOptional(),
        PayFrequency: z
          .enum(['Monthly', 'Weekly'])
          .meta({ description: "The cis instructions' pay frequency" })
          .exactOptional(),
        PeriodEnd: z
          .int32()
          .meta({ description: "The cis instructions' period end" })
          .exactOptional(),
        PeriodStart: z
          .int32()
          .meta({ description: "The cis instructions' period start" })
          .exactOptional(),
        TaxYearEnd: z
          .int32()
          .meta({ description: "The cis instructions' tax year end" })
          .exactOptional(),
        TaxYearStart: z
          .int32()
          .meta({ description: "The cis instructions' tax year start" })
          .exactOptional(),
        UOM: z
          .enum(['NotSet', 'Minute', 'Hour', 'Day', 'Week', 'Month', 'Year', 'Unit'])
          .meta({ description: "The cis instructions' u o m" })
          .exactOptional(),
        Units: z.number().meta({ description: "The cis instructions' units" }).exactOptional(),
        VAT: z.number().meta({ description: "The cis instructions' v a t" }).exactOptional(),
        Value: z.number().meta({ description: "The cis instructions' value" }).exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'CisInstruction' })

export type CisInstruction = z.infer<typeof CisInstructionSchema>

export const CisJobInstructionBaseSchema = z
  .object({
    CisJobInstructionBase: z
      .object({
        Employer: z
          .object({
            '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
            '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
            '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
          })
          .meta({ description: "The cis job instruction bases' employer" })
          .exactOptional(),
        HoldingDate: z.iso
          .datetime({ offset: true })
          .meta({ description: "The cis job instruction bases' holding date" })
          .exactOptional(),
        SubContractors: z
          .object({
            SubContractor: z
              .array(
                z.object({
                  '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
                  '@rel': z
                    .string()
                    .meta({ description: "The links' target type" })
                    .exactOptional(),
                  '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .meta({ description: "The cis job instruction bases' sub contractors" })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'CisJobInstructionBase' })

export type CisJobInstructionBase = z.infer<typeof CisJobInstructionBaseSchema>

export const CisLineSchema = z
  .object({
    CisLine: z
      .object({
        CisDeduction: z
          .number()
          .meta({ description: "The cis lines' cis deduction" })
          .exactOptional(),
        CisLineType: z
          .string()
          .meta({ description: "The cis lines' cis line type" })
          .exactOptional(),
        Description: z.string().meta({ description: "The cis lines' description" }).exactOptional(),
        Generated: z.iso
          .datetime({ offset: true })
          .meta({ description: "The cis lines' generated" })
          .exactOptional(),
        GrossPay: z.number().meta({ description: "The cis lines' gross pay" }).exactOptional(),
        NominalCodeKey: z
          .string()
          .meta({ description: "The cis lines' nominal code key" })
          .exactOptional(),
        PayFrequency: z
          .enum(['Monthly', 'Weekly'])
          .meta({ description: "The cis lines' pay frequency" })
          .exactOptional(),
        TaxMonth: z.int32().meta({ description: "The cis lines' tax month" }).exactOptional(),
        TaxPeriod: z.int32().meta({ description: "The cis lines' tax period" }).exactOptional(),
        TaxTreatment: z
          .enum(['Taxable', 'NonTaxable', 'Notional', 'Materials'])
          .meta({ description: "The cis lines' tax treatment" })
          .exactOptional(),
        TaxYear: z.int32().meta({ description: "The cis lines' tax year" }).exactOptional(),
        UOM: z
          .enum(['NotSet', 'Minute', 'Hour', 'Day', 'Week', 'Month', 'Year', 'Unit'])
          .meta({ description: "The cis lines' u o m" })
          .exactOptional(),
        UnitRate: z.number().meta({ description: "The cis lines' unit rate" }).exactOptional(),
        Units: z.number().meta({ description: "The cis lines' units" }).exactOptional(),
        VAT: z.number().meta({ description: "The cis lines' v a t" }).exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'CisLine' })

export type CisLine = z.infer<typeof CisLineSchema>

export const CisLineTypeSchema = z
  .object({
    CisLineType: z
      .object({
        Description: z
          .string()
          .meta({ description: "The cis line types' description" })
          .exactOptional(),
        LineType: z.string().meta({ description: "The cis line types' line type" }).exactOptional(),
        NominalCode: z
          .object({
            '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
            '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
            '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
          })
          .meta({ description: "The cis line types' nominal code" })
          .exactOptional(),
        TaxTreatment: z
          .enum(['Taxable', 'NonTaxable', 'Notional', 'Materials'])
          .meta({ description: "The cis line types' tax treatment" })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'CisLineType' })

export type CisLineType = z.infer<typeof CisLineTypeSchema>

export const CisTransactionSchema = z
  .object({
    CisTransaction: z
      .object({
        CisMessageType: z
          .enum(['Verification', 'Return'])
          .meta({ description: "The cis transactions' cis message type" })
          .exactOptional(),
        EmployerCore: z
          .object({
            '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
            '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
            '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
          })
          .meta({ description: "The cis transactions' employer core" })
          .exactOptional(),
        RequestData: z
          .string()
          .meta({ description: "The cis transactions' request data" })
          .exactOptional(),
        ResponseData: z
          .string()
          .meta({ description: "The cis transactions' response data" })
          .exactOptional(),
        TaxYear: z.int32().meta({ description: "The cis transactions' tax year" }).exactOptional(),
        Timestamp: z.iso
          .datetime({ offset: true })
          .meta({ description: "The cis transactions' timestamp" })
          .exactOptional(),
        TransactionStatus: z
          .enum([
            'New',
            'RequestGenerated',
            'CompletedWithError',
            'CompletedWithSuccess',
            'TimeOut',
          ])
          .meta({ description: "The cis transactions' transaction status" })
          .exactOptional(),
        TransmissionDate: z.iso
          .datetime({ offset: true })
          .meta({ description: "The cis transactions' transmission date" })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'CisTransaction' })

export type CisTransaction = z.infer<typeof CisTransactionSchema>

export const CommentarySchema = z
  .object({
    Commentary: z
      .object({
        Created: z.iso
          .datetime({ offset: true })
          .meta({ description: "The commentarys' created" })
          .exactOptional(),
        Detail: z.string().meta({ description: "The commentarys' detail" }).exactOptional(),
        Employee: z
          .object({
            '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
            '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
            '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
          })
          .meta({ description: "The commentarys' employee" })
          .exactOptional(),
        PayRun: z
          .object({
            '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
            '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
            '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
          })
          .meta({ description: "The commentarys' pay run" })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'Commentary' })

export type Commentary = z.infer<typeof CommentarySchema>

export const DpsJobInstructionSchema = z
  .object({
    DpsJobInstruction: z
      .object({
        Apply: z.boolean().meta({ description: "The dps job instructions' apply" }).exactOptional(),
        Employer: z
          .object({
            '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
            '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
            '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
          })
          .meta({ description: "The dps job instructions' employer" })
          .exactOptional(),
        FromDate: z.iso
          .date()
          .meta({ description: "The dps job instructions' from date" })
          .exactOptional(),
        HoldingDate: z.iso
          .datetime({ offset: true })
          .meta({ description: "The dps job instructions' holding date" })
          .exactOptional(),
        MessageTypes: z
          .object({ Type: z.array(z.object({})).exactOptional() })
          .meta({ description: "The dps job instructions' message types" })
          .exactOptional(),
        MessagesToProcess: z
          .object({
            Message: z
              .array(
                z.object({
                  '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
                  '@rel': z
                    .string()
                    .meta({ description: "The links' target type" })
                    .exactOptional(),
                  '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .meta({ description: "The dps job instructions' messages to process" })
          .exactOptional(),
        Retrieve: z
          .boolean()
          .meta({ description: "The dps job instructions' retrieve" })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'DpsJobInstruction' })

export type DpsJobInstruction = z.infer<typeof DpsJobInstructionSchema>

export const DpsMessageSchema = z
  .object({
    DpsMessage: z
      .object({
        FormType: z.string().meta({ description: "The dps messages' form type" }).exactOptional(),
        IssueDate: z.iso
          .date()
          .meta({ description: "The dps messages' issue date" })
          .exactOptional(),
        LastUpdated: z.iso
          .datetime({ offset: true })
          .meta({ description: "The dps messages' last updated" })
          .exactOptional(),
        Message: z.string().meta({ description: "The dps messages' message" }).exactOptional(),
        MessageStatus: z
          .enum(['Retrieved', 'Applied', 'Unresolved', 'Ignored', 'Information'])
          .meta({ description: "The dps messages' message status" })
          .exactOptional(),
        MessageType: z
          .string()
          .meta({ description: "The dps messages' message type" })
          .exactOptional(),
        ProcessingResult: z
          .string()
          .meta({ description: "The dps messages' processing result" })
          .exactOptional(),
        RetrieveDate: z.iso
          .datetime({ offset: true })
          .meta({ description: "The dps messages' retrieve date" })
          .exactOptional(),
        SequenceNumber: z
          .int32()
          .meta({ description: "The dps messages' sequence number" })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'DpsMessage' })

export type DpsMessage = z.infer<typeof DpsMessageSchema>

export const EmployeeSchema = z
  .object({
    Employee: z
      .object({
        AEAssessmentOverride: z
          .enum([
            'None',
            'OptOut',
            'OptIn',
            'VoluntaryJoiner',
            'ContractualPension',
            'CeasedMembership',
            'Leaver',
            'Excluded',
          ])
          .meta({ description: "The employees' a e assessment override" })
          .exactOptional(),
        AEAssessmentOverrideDate: z.iso
          .date()
          .meta({ description: "The employees' a e assessment override date" })
          .exactOptional(),
        AEExclusionReasonCode: z
          .enum([
            'OtherNotKnown',
            'NotAWorker',
            'NotUKWorker',
            'TemporaryUKWorker',
            'OutsideAgeRange',
            'SingleEmployeeDirector',
            'CeasedMembershipWithin12Months',
            'CeasedMembershipBeyond12Months',
            'WorkerWULSWithin12Month',
            'WorkerWULSBeyond12Month',
            'WorkerInNoticePeriod',
            'WorkerTaxProtection',
          ])
          .meta({ description: "The employees' a e exclusion reason code" })
          .exactOptional(),
        AEPostponementDate: z.iso
          .date()
          .meta({ description: "The employees' a e postponement date" })
          .exactOptional(),
        Address: z
          .object({
            Address1: z.string().meta({ description: "The addresss' line 1" }).exactOptional(),
            Address2: z.string().meta({ description: "The addresss' line 2" }).exactOptional(),
            Address3: z.string().meta({ description: "The addresss' line 3" }).exactOptional(),
            Address4: z.string().meta({ description: "The addresss' line 4" }).exactOptional(),
            Country: z.string().meta({ description: "The addresss' country" }).exactOptional(),
            Postcode: z.string().meta({ description: "The addresss' postcode" }).exactOptional(),
          })
          .meta({ description: "The employees' address" })
          .exactOptional(),
        BankAccount: z
          .object({
            AccountName: z
              .string()
              .meta({ description: "The bank accounts' account name" })
              .exactOptional(),
            AccountNumber: z
              .string()
              .meta({ description: "The bank accounts' account number" })
              .exactOptional(),
            BranchName: z
              .string()
              .meta({ description: "The bank accounts' branch name" })
              .exactOptional(),
            Reference: z
              .string()
              .meta({ description: "The bank accounts' reference" })
              .exactOptional(),
            SortCode: z
              .string()
              .meta({ description: "The bank accounts' sort code" })
              .exactOptional(),
          })
          .meta({ description: "The employees' bank account" })
          .exactOptional(),
        Code: z.string().meta({ description: "The employees' code" }).exactOptional(),
        DateOfBirth: z.iso
          .date()
          .meta({ description: "The employees' date of birth" })
          .exactOptional(),
        Deactivated: z
          .boolean()
          .meta({ description: "The employees' deactivated" })
          .exactOptional(),
        DirectorshipAppointmentDate: z.iso
          .date()
          .meta({ description: "The employees' directorship appointment date" })
          .exactOptional(),
        EEACitizen: z
          .boolean()
          .meta({ description: "The employees' e e a citizen" })
          .exactOptional(),
        EPM6: z.boolean().meta({ description: "The employees' e p m6" }).exactOptional(),
        EffectiveDate: z.iso
          .date()
          .meta({ description: "The employees' effective date" })
          .exactOptional(),
        EmployeePartner: z
          .object({
            FirstName: z
              .string()
              .meta({ description: "The employee partners' first name" })
              .exactOptional(),
            Initials: z
              .string()
              .meta({ description: "The employee partners' initials" })
              .exactOptional(),
            LastName: z
              .string()
              .meta({ description: "The employee partners' last name" })
              .exactOptional(),
            MiddleName: z
              .string()
              .meta({ description: "The employee partners' middle name" })
              .exactOptional(),
            NiNumber: z
              .string()
              .meta({ description: "The employee partners' ni number" })
              .exactOptional(),
          })
          .meta({ description: "The employees' employee partner" })
          .exactOptional(),
        FirstName: z
          .string()
          .meta({ description: "The employees' the first name" })
          .exactOptional(),
        Gender: z
          .enum(['Unknown', 'Male', 'Female'])
          .meta({ description: "The employees' gender" })
          .exactOptional(),
        HoursPerWeek: z
          .number()
          .meta({ description: "The employees' hours per week" })
          .exactOptional(),
        Initials: z.string().meta({ description: "The employees' initials" }).exactOptional(),
        IrregularEmployment: z
          .boolean()
          .meta({ description: "The employees' irregular employment" })
          .exactOptional(),
        IsAgencyWorker: z
          .boolean()
          .meta({ description: "The employees' is agency worker" })
          .exactOptional(),
        LastName: z.string().meta({ description: "The employees' last name" }).exactOptional(),
        LeaverReason: z
          .enum([
            'Resigned',
            'Dismissed',
            'Redundant',
            'Retired',
            'Deceased',
            'LegalCustody',
            'Other',
          ])
          .meta({ description: "The employees' leaver reason" })
          .exactOptional(),
        LeavingDate: z.iso
          .date()
          .meta({ description: "The employees' leaving date" })
          .exactOptional(),
        MaritalStatus: z
          .enum(['NotSet', 'Single', 'Married', 'Divorced', 'Widowed'])
          .meta({ description: "The employees' marital status" })
          .exactOptional(),
        MetaData: z.object({}).meta({ description: "The employees' meta data" }).exactOptional(),
        MiddleName: z.string().meta({ description: "The employees' middle name" }).exactOptional(),
        NextRevisionDate: z.iso
          .date()
          .meta({ description: "The employees' next revision date" })
          .exactOptional(),
        NiNumber: z.string().meta({ description: "The employees' ni number" }).exactOptional(),
        NicLiability: z
          .enum([
            'HasOtherJob',
            'IsFemaleEntitledToReducedRate',
            'IsNotLiable',
            'IsContractedOut',
            'IsFullyLiable',
            'IsApprentice',
            'LeaverBeyond6Weeks',
            'PaymentAfterLeavingIrregular',
            'IsFreePortWorker',
            'IsNotLiableForEmployerNi',
          ])
          .meta({ description: "The employees' nic liability" })
          .exactOptional(),
        OffPayrollWorker: z
          .boolean()
          .meta({ description: "The employees' off payroll worker" })
          .exactOptional(),
        OnStrike: z.boolean().meta({ description: "The employees' on strike" }).exactOptional(),
        P45IssuedDate: z.iso
          .date()
          .meta({ description: "The employees' p45 issued date" })
          .exactOptional(),
        PassportNumber: z
          .string()
          .meta({ description: "The employees' passport number" })
          .exactOptional(),
        PaySchedule: z
          .object({
            '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
            '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
            '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
          })
          .meta({ description: "The employees' pay schedule" })
          .exactOptional(),
        PaymentMethod: z
          .enum(['NotSet', 'Cash', 'Cheque', 'BACS', 'FasterPayments', 'Other'])
          .meta({ description: "The employees' payment method" })
          .exactOptional(),
        PaymentToANonIndividual: z
          .boolean()
          .meta({ description: "The employees' payment to a non individual" })
          .exactOptional(),
        Region: z
          .enum(['NotSet', 'England', 'Scotland', 'Wales'])
          .meta({ description: "The employees' region" })
          .exactOptional(),
        Revision: z.int32().meta({ description: "The employees' revision" }).exactOptional(),
        RuleExclusions: z
          .enum([
            'None',
            'NiMissingPayInstructionRule',
            'TaxMissingPayInstructionRule',
            'TaxCodeUpliftRule',
            'NiSetExpectedLetterRule',
            'NiDateOfBirthChangeRetrospectiveCRule',
            'NiDefermentStatusChangeRule',
            'NiEndContractedOutTransferRule',
            'PaymentAfterLeavingTaxCodeRule',
            'LeaverEndInstructionsRule',
            'P45StudentLoanInstructionRule',
            'P45TaxInstructionRule',
            'P45YtdTaxRule',
            'YtdInstructionRule',
            'TaxCodeRegionChangeRule',
            'AutoEnrolmentStatusChangeRule',
            'EmployeeDeceasedRule',
            'BenefitInstructionAutoEndRule',
          ])
          .meta({ description: "The employees' rule exclusions" })
          .exactOptional(),
        Seconded: z
          .enum(['NotSet', 'Stay183DaysOrMore', 'StayLessThan183Days', 'InOutUk'])
          .meta({ description: "The employees' seconded" })
          .exactOptional(),
        StartDate: z.iso.date().meta({ description: "The employees' start date" }).exactOptional(),
        StarterDeclaration: z
          .enum(['PreviouslyReported', 'A', 'B', 'C'])
          .meta({ description: "The employees' starter declaration" })
          .exactOptional(),
        Territory: z
          .literal('UnitedKingdom')
          .meta({ description: "The employees' territory" })
          .exactOptional(),
        Title: z.string().meta({ description: "The employees' title" }).exactOptional(),
        VeteranPeriodStartDate: z.iso
          .date()
          .meta({ description: "The employees' veteran period start date" })
          .exactOptional(),
        WorkingWeek: z
          .enum([
            'None',
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'AllWeekDays',
            'Saturday',
            'Sunday',
            'AllDays',
          ])
          .meta({ description: "The employees' working week" })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'Employee' })

export type Employee = z.infer<typeof EmployeeSchema>

export const EmployeeSecretSchema = z
  .object({
    EmployeeSecret: z
      .object({
        Created: z.iso
          .datetime({ offset: true })
          .meta({ description: "The employee secrets' created" })
          .exactOptional(),
        Name: z.string().meta({ description: "The employee secrets' name" }).exactOptional(),
        Value: z.string().meta({ description: "The employee secrets' value" }).exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'EmployeeSecret' })

export type EmployeeSecret = z.infer<typeof EmployeeSecretSchema>

export const EmployeeSummarySchema = z.any().meta({ ref: 'EmployeeSummary' })

export type EmployeeSummary = z.infer<typeof EmployeeSummarySchema>

export const EmployerSchema = z
  .object({
    Employer: z
      .object({
        Address: z
          .object({
            Address1: z.string().meta({ description: "The addresss' line 1" }).exactOptional(),
            Address2: z.string().meta({ description: "The addresss' line 2" }).exactOptional(),
            Address3: z.string().meta({ description: "The addresss' line 3" }).exactOptional(),
            Address4: z.string().meta({ description: "The addresss' line 4" }).exactOptional(),
            Country: z.string().meta({ description: "The addresss' country" }).exactOptional(),
            Postcode: z.string().meta({ description: "The addresss' postcode" }).exactOptional(),
          })
          .meta({ description: "The employers' address" })
          .exactOptional(),
        ApprenticeshipLevyAllowance: z
          .number()
          .meta({ description: "The employers' apprenticeship levy allowance" })
          .exactOptional(),
        AutoEnrolment: z
          .object({
            Pension: z
              .object({
                '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
                '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
                '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
              })
              .meta({ description: "The employer auto enrolments' pension" })
              .exactOptional(),
            PostponementDate: z.iso
              .date()
              .meta({ description: "The employer auto enrolments' postponement date" })
              .exactOptional(),
            PrimaryAddress: z
              .object({
                Address1: z.string().meta({ description: "The addresss' line 1" }).exactOptional(),
                Address2: z.string().meta({ description: "The addresss' line 2" }).exactOptional(),
                Address3: z.string().meta({ description: "The addresss' line 3" }).exactOptional(),
                Address4: z.string().meta({ description: "The addresss' line 4" }).exactOptional(),
                Country: z.string().meta({ description: "The addresss' country" }).exactOptional(),
                Postcode: z
                  .string()
                  .meta({ description: "The addresss' postcode" })
                  .exactOptional(),
              })
              .meta({ description: "The employer auto enrolments' primary address" })
              .exactOptional(),
            PrimaryEmail: z
              .string()
              .meta({ description: "The employer auto enrolments' primary email" })
              .exactOptional(),
            PrimaryFirstName: z
              .string()
              .meta({ description: "The employer auto enrolments' primary first name" })
              .exactOptional(),
            PrimaryJobTitle: z
              .string()
              .meta({ description: "The employer auto enrolments' primary job title" })
              .exactOptional(),
            PrimaryLastName: z
              .string()
              .meta({ description: "The employer auto enrolments' primary last name" })
              .exactOptional(),
            PrimaryTelephone: z
              .string()
              .meta({ description: "The employer auto enrolments' primary telephone" })
              .exactOptional(),
            ReEnrolmentDayOffset: z
              .int32()
              .meta({ description: "The employer auto enrolments' re enrolment day offset" })
              .exactOptional(),
            ReEnrolmentMonthOffset: z
              .int32()
              .meta({ description: "The employer auto enrolments' re enrolment month offset" })
              .exactOptional(),
            RecentOptOutReEnrolmentExcluded: z
              .boolean()
              .meta({
                description: "The employer auto enrolments' recent opt out re enrolment excluded",
              })
              .exactOptional(),
            SecondaryAddress: z
              .object({
                Address1: z.string().meta({ description: "The addresss' line 1" }).exactOptional(),
                Address2: z.string().meta({ description: "The addresss' line 2" }).exactOptional(),
                Address3: z.string().meta({ description: "The addresss' line 3" }).exactOptional(),
                Address4: z.string().meta({ description: "The addresss' line 4" }).exactOptional(),
                Country: z.string().meta({ description: "The addresss' country" }).exactOptional(),
                Postcode: z
                  .string()
                  .meta({ description: "The addresss' postcode" })
                  .exactOptional(),
              })
              .meta({ description: "The employer auto enrolments' secondary address" })
              .exactOptional(),
            SecondaryEmail: z
              .string()
              .meta({ description: "The employer auto enrolments' secondary email" })
              .exactOptional(),
            SecondaryFirstName: z
              .string()
              .meta({ description: "The employer auto enrolments' secondary first name" })
              .exactOptional(),
            SecondaryJobTitle: z
              .string()
              .meta({ description: "The employer auto enrolments' secondary job title" })
              .exactOptional(),
            SecondaryLastName: z
              .string()
              .meta({ description: "The employer auto enrolments' secondary last name" })
              .exactOptional(),
            SecondaryTelephone: z
              .string()
              .meta({ description: "The employer auto enrolments' secondary telephone" })
              .exactOptional(),
            StagingDate: z.iso
              .date()
              .meta({ description: "The employer auto enrolments' staging date" })
              .exactOptional(),
          })
          .meta({ description: "The employers' auto enrolment" })
          .exactOptional(),
        BacsServiceUserNumber: z
          .string()
          .meta({ description: "The employers' bacs service user number" })
          .exactOptional(),
        BankAccount: z
          .object({
            AccountName: z
              .string()
              .meta({ description: "The bank accounts' account name" })
              .exactOptional(),
            AccountNumber: z
              .string()
              .meta({ description: "The bank accounts' account number" })
              .exactOptional(),
            BranchName: z
              .string()
              .meta({ description: "The bank accounts' branch name" })
              .exactOptional(),
            Reference: z
              .string()
              .meta({ description: "The bank accounts' reference" })
              .exactOptional(),
            SortCode: z
              .string()
              .meta({ description: "The bank accounts' sort code" })
              .exactOptional(),
          })
          .meta({ description: "The employers' bank account" })
          .exactOptional(),
        CalculateApprenticeshipLevy: z
          .boolean()
          .meta({ description: "The employers' calculate apprenticeship levy" })
          .exactOptional(),
        ClaimEmploymentAllowance: z
          .boolean()
          .meta({ description: "The employers' claim employment allowance" })
          .exactOptional(),
        ClaimSmallEmployerRelief: z
          .boolean()
          .meta({ description: "The employers' claim small employer relief" })
          .exactOptional(),
        EffectiveDate: z.iso
          .date()
          .meta({ description: "The employers' effective date" })
          .exactOptional(),
        HmrcSettings: z
          .object({
            AccountingOfficeRef: z
              .string()
              .meta({ description: "The hmrc settingss' accounting office ref" })
              .exactOptional(),
            COTAXRef: z
              .string()
              .meta({ description: "The hmrc settingss' c o t a x ref" })
              .exactOptional(),
            ContactEmail: z
              .string()
              .meta({ description: "The hmrc settingss' contact email" })
              .exactOptional(),
            ContactFax: z
              .string()
              .meta({ description: "The hmrc settingss' contact fax" })
              .exactOptional(),
            ContactFirstName: z
              .string()
              .meta({ description: "The hmrc settingss' contact first name" })
              .exactOptional(),
            ContactLastName: z
              .string()
              .meta({ description: "The hmrc settingss' contact last name" })
              .exactOptional(),
            ContactTelephone: z
              .string()
              .meta({ description: "The hmrc settingss' contact telephone" })
              .exactOptional(),
            EmploymentAllowanceOverride: z
              .number()
              .meta({ description: "The hmrc settingss' employment allowance override" })
              .exactOptional(),
            Password: z
              .string()
              .meta({ description: "The hmrc settingss' password" })
              .exactOptional(),
            SAUTR: z
              .string()
              .meta({ description: "The hmrc settingss' s a u t r" })
              .exactOptional(),
            Sender: z
              .enum([
                'Employer',
                'Individual',
                'Company',
                'Agent',
                'Bureau',
                'Partnership',
                'Trust',
                'Government',
                'ActingInCapacity',
                'Other',
              ])
              .meta({ description: "The hmrc settingss' sender" })
              .exactOptional(),
            SenderId: z
              .string()
              .meta({ description: "The hmrc settingss' sender id" })
              .exactOptional(),
            StateAidSector: z
              .enum([
                'Agriculture',
                'FisheriesAquaculture',
                'RoadTransport',
                'Industrial',
                'NotApplicable',
              ])
              .meta({ description: "The hmrc settingss' state aid sector" })
              .exactOptional(),
            TaxOfficeNumber: z
              .string()
              .meta({ description: "The hmrc settingss' tax office number" })
              .exactOptional(),
            TaxOfficeReference: z
              .string()
              .meta({ description: "The hmrc settingss' tax office reference" })
              .exactOptional(),
          })
          .meta({ description: "The employers' hmrc settings" })
          .exactOptional(),
        MetaData: z.object({}).meta({ description: "The employers' meta data" }).exactOptional(),
        Name: z.string().meta({ description: "The employers' name" }).exactOptional(),
        NextRevisionDate: z.iso
          .date()
          .meta({ description: "The employers' next revision date" })
          .exactOptional(),
        Region: z
          .enum(['NotSet', 'England', 'Scotland', 'Wales'])
          .meta({ description: "The employers' region" })
          .exactOptional(),
        Revision: z.int32().meta({ description: "The employers' revision" }).exactOptional(),
        RuleExclusions: z
          .enum([
            'None',
            'NiMissingPayInstructionRule',
            'TaxMissingPayInstructionRule',
            'TaxCodeUpliftRule',
            'NiSetExpectedLetterRule',
            'NiDateOfBirthChangeRetrospectiveCRule',
            'NiDefermentStatusChangeRule',
            'NiEndContractedOutTransferRule',
            'PaymentAfterLeavingTaxCodeRule',
            'LeaverEndInstructionsRule',
            'P45StudentLoanInstructionRule',
            'P45TaxInstructionRule',
            'P45YtdTaxRule',
            'YtdInstructionRule',
            'TaxCodeRegionChangeRule',
            'AutoEnrolmentStatusChangeRule',
            'EmployeeDeceasedRule',
            'BenefitInstructionAutoEndRule',
          ])
          .meta({ description: "The employers' rule exclusions" })
          .exactOptional(),
        Territory: z
          .literal('UnitedKingdom')
          .meta({ description: "The employers' territory" })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'Employer' })

export type Employer = z.infer<typeof EmployerSchema>

export const EmployerSecretSchema = z
  .object({
    EmployerSecret: z
      .object({
        Created: z.iso
          .datetime({ offset: true })
          .meta({ description: "The employer secrets' created" })
          .exactOptional(),
        Name: z.string().meta({ description: "The employer secrets' name" }).exactOptional(),
        Value: z.string().meta({ description: "The employer secrets' value" }).exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'EmployerSecret' })

export type EmployerSecret = z.infer<typeof EmployerSecretSchema>

export const EmployerSummarySchema = z.any().meta({ ref: 'EmployerSummary' })

export type EmployerSummary = z.infer<typeof EmployerSummarySchema>

export const ErrorModelSchema = z
  .object({
    ErrorModel: z
      .object({
        Description: z
          .string()
          .meta({ description: "The error models' description" })
          .exactOptional(),
        ErrorCategory: z
          .enum(['General', 'NotFound', 'NotAuthorised', 'ValidationFailure'])
          .meta({ description: "The error models' error category" })
          .exactOptional(),
        Errors: z
          .object({ Error: z.array(z.string()).exactOptional() })
          .meta({ description: "The error models' errors" })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'ErrorModel' })

export type ErrorModel = z.infer<typeof ErrorModelSchema>

export const HealthCheckSchema = z
  .object({
    HealthCheck: z
      .object({
        Info: z.string().meta({ description: "The health checks' info" }).exactOptional(),
        Version: z.string().meta({ description: "The health checks' version" }).exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'HealthCheck' })

export type HealthCheck = z.infer<typeof HealthCheckSchema>

export const HolidaySchemeSchema = z
  .object({
    HolidayScheme: z
      .object({
        AccrualPayCodes: z
          .object({ PayCode: z.array(z.string()).exactOptional() })
          .meta({ description: "The holiday schemes' accrual pay codes" })
          .exactOptional(),
        AllowExceedAnnualEntitlement: z
          .boolean()
          .meta({ description: "The holiday schemes' allow exceed annual entitlement" })
          .exactOptional(),
        AllowNegativeBalance: z
          .boolean()
          .meta({ description: "The holiday schemes' allow negative balance" })
          .exactOptional(),
        AnnualEntitlementWeeks: z
          .number()
          .meta({ description: "The holiday schemes' annual entitlement weeks" })
          .exactOptional(),
        BankHolidayInclusive: z
          .boolean()
          .meta({ description: "The holiday schemes' bank holiday inclusive" })
          .exactOptional(),
        Code: z.string().meta({ description: "The holiday schemes' code" }).exactOptional(),
        EffectiveDate: z.iso
          .date()
          .meta({ description: "The holiday schemes' effective date" })
          .exactOptional(),
        MaxCarryOverDays: z
          .number()
          .meta({ description: "The holiday schemes' max carry over days" })
          .exactOptional(),
        NextRevisionDate: z.iso
          .date()
          .meta({ description: "The holiday schemes' next revision date" })
          .exactOptional(),
        OffsetPayment: z
          .boolean()
          .meta({ description: "The holiday schemes' offset payment" })
          .exactOptional(),
        Revision: z.int32().meta({ description: "The holiday schemes' revision" }).exactOptional(),
        SchemeCeasedDate: z.iso
          .date()
          .meta({ description: "The holiday schemes' scheme ceased date" })
          .exactOptional(),
        SchemeKey: z
          .string()
          .meta({ description: "The holiday schemes' scheme key" })
          .exactOptional(),
        SchemeName: z
          .string()
          .meta({ description: "The holiday schemes' scheme name" })
          .exactOptional(),
        YearStartDay: z
          .int32()
          .meta({ description: "The holiday schemes' year start day" })
          .exactOptional(),
        YearStartMonth: z
          .int32()
          .meta({ description: "The holiday schemes' year start month" })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'HolidayScheme' })

export type HolidayScheme = z.infer<typeof HolidaySchemeSchema>

export const JobInfoSchema = z
  .object({
    JobInfo: z
      .object({
        Created: z.iso
          .datetime({ offset: true })
          .meta({ description: "The job infos' created" })
          .exactOptional(),
        EmployerKey: z
          .string()
          .meta({ description: "The job infos' employer key" })
          .exactOptional(),
        Errors: z
          .object({ Error: z.array(z.string()).exactOptional() })
          .meta({ description: "The job infos' errors" })
          .exactOptional(),
        HoldingDate: z.iso
          .datetime({ offset: true })
          .meta({ description: "The job infos' holding date" })
          .exactOptional(),
        JobId: z.string().meta({ description: "The job infos' job id" }).exactOptional(),
        JobStatus: z
          .enum(['New', 'Pending', 'InProgress', 'Success', 'Failed', 'OnHold'])
          .meta({ description: "The job infos' job status" })
          .exactOptional(),
        JobType: z.string().meta({ description: "The job infos' job type" }).exactOptional(),
        LastUpdated: z.iso
          .datetime({ offset: true })
          .meta({ description: "The job infos' last updated" })
          .exactOptional(),
        Progress: z.number().meta({ description: "The job infos' progress" }).exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'JobInfo' })

export type JobInfo = z.infer<typeof JobInfoSchema>

export const JournalExpressionDataTableSchema = z.any().meta({ ref: 'JournalExpressionDataTable' })

export type JournalExpressionDataTable = z.infer<typeof JournalExpressionDataTableSchema>

export const JournalInstructionSchema = z
  .object({
    JournalInstruction: z
      .object({
        AccountingType: z
          .enum(['Credit', 'Debit'])
          .meta({ description: "The journal instructions' accounting type" })
          .exactOptional(),
        Description: z
          .string()
          .meta({ description: "The journal instructions' description" })
          .exactOptional(),
        EndDate: z.iso
          .date()
          .meta({ description: "The journal instructions' end date" })
          .exactOptional(),
        Expression: z
          .string()
          .meta({ description: "The journal instructions' expression" })
          .exactOptional(),
        JournalLineTag: z
          .string()
          .meta({ description: "The journal instructions' journal line tag" })
          .exactOptional(),
        LedgerTarget: z
          .string()
          .meta({ description: "The journal instructions' ledger target" })
          .exactOptional(),
        NomCode: z
          .string()
          .meta({ description: "The journal instructions' nom code" })
          .exactOptional(),
        StartDate: z.iso
          .date()
          .meta({ description: "The journal instructions' start date" })
          .exactOptional(),
        SubNomCode: z
          .string()
          .meta({ description: "The journal instructions' sub nom code" })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'JournalInstruction' })

export type JournalInstruction = z.infer<typeof JournalInstructionSchema>

export const JournalLineSchema = z
  .object({
    JournalLine: z
      .object({
        Credit: z.number().meta({ description: "The journal lines' credit" }).exactOptional(),
        Debit: z.number().meta({ description: "The journal lines' debit" }).exactOptional(),
        Description: z
          .string()
          .meta({ description: "The journal lines' description" })
          .exactOptional(),
        Employee: z
          .object({
            '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
            '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
            '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
          })
          .meta({ description: "The journal lines' employee" })
          .exactOptional(),
        Generated: z.iso
          .datetime({ offset: true })
          .meta({ description: "The journal lines' generated" })
          .exactOptional(),
        Grouping: z.string().meta({ description: "The journal lines' grouping" }).exactOptional(),
        LedgerTarget: z
          .string()
          .meta({ description: "The journal lines' ledger target" })
          .exactOptional(),
        NomCode: z.string().meta({ description: "The journal lines' nom code" }).exactOptional(),
        PayFrequency: z
          .enum(['Weekly', 'Monthly', 'TwoWeekly', 'FourWeekly', 'Yearly'])
          .meta({ description: "The journal lines' pay frequency" })
          .exactOptional(),
        PayRun: z
          .object({
            '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
            '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
            '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
          })
          .meta({ description: "The journal lines' pay run" })
          .exactOptional(),
        SubContractor: z
          .object({
            '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
            '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
            '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
          })
          .meta({ description: "The journal lines' sub contractor" })
          .exactOptional(),
        SubNomCode: z
          .string()
          .meta({ description: "The journal lines' sub nom code" })
          .exactOptional(),
        TaxPeriod: z.int32().meta({ description: "The journal lines' tax period" }).exactOptional(),
        TaxYear: z.int32().meta({ description: "The journal lines' tax year" }).exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'JournalLine' })

export type JournalLine = z.infer<typeof JournalLineSchema>

export const LinkSchema = z
  .object({
    Link: z
      .object({
        '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
        '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
        '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'Link' })

export type Link = z.infer<typeof LinkSchema>

export const LinkCollectionSchema = z
  .object({
    LinkCollection: z
      .object({
        Links: z
          .object({
            Link: z
              .array(
                z.object({
                  '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
                  '@rel': z
                    .string()
                    .meta({ description: "The links' target type" })
                    .exactOptional(),
                  '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .meta({ description: "The link collections' links" })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'LinkCollection' })

export type LinkCollection = z.infer<typeof LinkCollectionSchema>

export const NominalCodeSchema = z
  .object({
    NominalCode: z
      .object({
        Description: z
          .string()
          .meta({ description: "The nominal codes' description" })
          .exactOptional(),
        Key: z.string().meta({ description: "The nominal codes' key" }).exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'NominalCode' })

export type NominalCode = z.infer<typeof NominalCodeSchema>

export const PayCodeSchema = z
  .object({
    PayCode: z
      .object({
        Benefit: z.boolean().meta({ description: "The pay codes' benefit" }).exactOptional(),
        Code: z.string().meta({ description: "The pay codes' code" }).exactOptional(),
        Description: z.string().meta({ description: "The pay codes' description" }).exactOptional(),
        EffectiveDate: z.iso
          .date()
          .meta({ description: "The pay codes' effective date" })
          .exactOptional(),
        MetaData: z.object({}).meta({ description: "The pay codes' meta data" }).exactOptional(),
        NextRevisionDate: z.iso
          .date()
          .meta({ description: "The pay codes' next revision date" })
          .exactOptional(),
        Niable: z.boolean().meta({ description: "The pay codes' niable" }).exactOptional(),
        NominalCode: z
          .object({
            '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
            '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
            '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
          })
          .meta({ description: "The pay codes' nominal code" })
          .exactOptional(),
        NonArrestable: z
          .boolean()
          .meta({ description: "The pay codes' non arrestable" })
          .exactOptional(),
        Notional: z.boolean().meta({ description: "The pay codes' notional" }).exactOptional(),
        Readonly: z.boolean().meta({ description: "The pay codes' readonly" }).exactOptional(),
        Region: z
          .enum(['NotSet', 'England', 'Scotland', 'Wales'])
          .meta({ description: "The pay codes' region" })
          .exactOptional(),
        Revision: z.int32().meta({ description: "The pay codes' revision" }).exactOptional(),
        Taxable: z.boolean().meta({ description: "The pay codes' taxable" }).exactOptional(),
        Territory: z
          .literal('UnitedKingdom')
          .meta({ description: "The pay codes' territory" })
          .exactOptional(),
        Type: z
          .enum(['NotSet', 'Payment', 'Deduction'])
          .meta({ description: "The pay codes' type" })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'PayCode' })

export type PayCode = z.infer<typeof PayCodeSchema>

export const PayInstructionSchema = z
  .object({
    PayInstruction: z
      .object({
        Description: z
          .string()
          .meta({ description: "The pay instructions' description" })
          .exactOptional(),
        EndDate: z.iso
          .date()
          .meta({ description: "The pay instructions' end date" })
          .exactOptional(),
        PayLineTag: z
          .string()
          .meta({ description: "The pay instructions' pay line tag" })
          .exactOptional(),
        StartDate: z.iso
          .date()
          .meta({ description: "The pay instructions' start date" })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'PayInstruction' })

export type PayInstruction = z.infer<typeof PayInstructionSchema>

export const PayLineSchema = z
  .object({
    PayLine: z
      .object({
        Calculator: z.string().meta({ description: "The pay lines' calculator" }).exactOptional(),
        Description: z.string().meta({ description: "The pay lines' description" }).exactOptional(),
        Generated: z.iso
          .datetime({ offset: true })
          .meta({ description: "The pay lines' generated" })
          .exactOptional(),
        PayCode: z.string().meta({ description: "The pay lines' pay code" }).exactOptional(),
        PayCodeType: z
          .enum(['NotSet', 'Payment', 'Deduction'])
          .meta({ description: "The pay lines' pay code type" })
          .exactOptional(),
        PayRunSequence: z
          .int32()
          .meta({ description: "The pay lines' pay run sequence" })
          .exactOptional(),
        PaymentDate: z.iso
          .date()
          .meta({ description: "The pay lines' payment date" })
          .exactOptional(),
        TaxPeriod: z.int32().meta({ description: "The pay lines' tax period" }).exactOptional(),
        TaxYear: z.int32().meta({ description: "The pay lines' tax year" }).exactOptional(),
        Value: z.number().meta({ description: "The pay lines' value" }).exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'PayLine' })

export type PayLine = z.infer<typeof PayLineSchema>

export const PayRunSchema = z
  .object({
    PayRun: z
      .object({
        Executed: z.iso
          .datetime({ offset: true })
          .meta({ description: "The pay runs' executed" })
          .exactOptional(),
        IsSupplementary: z
          .boolean()
          .meta({ description: "The pay runs' is supplementary" })
          .exactOptional(),
        PayFrequency: z
          .enum(['Weekly', 'Monthly', 'TwoWeekly', 'FourWeekly', 'Yearly'])
          .meta({ description: "The pay runs' pay frequency" })
          .exactOptional(),
        PaySchedule: z
          .object({
            '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
            '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
            '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
          })
          .meta({ description: "The pay runs' pay schedule" })
          .exactOptional(),
        PaymentDate: z.iso
          .date()
          .meta({ description: "The pay runs' payment date" })
          .exactOptional(),
        PeriodEnd: z.iso.date().meta({ description: "The pay runs' period end" }).exactOptional(),
        PeriodStart: z.iso
          .date()
          .meta({ description: "The pay runs' period start" })
          .exactOptional(),
        ProceedingPayRun: z
          .object({
            '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
            '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
            '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
          })
          .meta({ description: "The pay runs' proceeding pay run" })
          .exactOptional(),
        Sequence: z.int32().meta({ description: "The pay runs' sequence" }).exactOptional(),
        TaxPeriod: z.int32().meta({ description: "The pay runs' tax period" }).exactOptional(),
        TaxYear: z.int32().meta({ description: "The pay runs' tax year" }).exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'PayRun' })

export type PayRun = z.infer<typeof PayRunSchema>

export const PayRunJobInstructionSchema = z
  .object({
    PayRunJobInstruction: z
      .object({
        Employees: z
          .object({
            Employee: z
              .array(
                z.object({
                  '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
                  '@rel': z
                    .string()
                    .meta({ description: "The links' target type" })
                    .exactOptional(),
                  '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .meta({ description: "The pay run job instructions' employees" })
          .exactOptional(),
        EndDate: z.iso
          .date()
          .meta({ description: "The pay run job instructions' end date" })
          .exactOptional(),
        HoldingDate: z.iso
          .datetime({ offset: true })
          .meta({ description: "The pay run job instructions' holding date" })
          .exactOptional(),
        IsSupplementary: z
          .boolean()
          .meta({ description: "The pay run job instructions' is supplementary" })
          .exactOptional(),
        PaySchedule: z
          .object({
            '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
            '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
            '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
          })
          .meta({ description: "The pay run job instructions' pay schedule" })
          .exactOptional(),
        PaymentDate: z.iso
          .date()
          .meta({ description: "The pay run job instructions' payment date" })
          .exactOptional(),
        StartDate: z.iso
          .date()
          .meta({ description: "The pay run job instructions' start date" })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'PayRunJobInstruction' })

export type PayRunJobInstruction = z.infer<typeof PayRunJobInstructionSchema>

export const PayScheduleSchema = z
  .object({
    PaySchedule: z
      .object({
        MetaData: z
          .object({})
          .meta({ description: "The pay schedules' meta data" })
          .exactOptional(),
        Name: z.string().meta({ description: "The pay schedules' name" }).exactOptional(),
        PayFrequency: z
          .enum(['Weekly', 'Monthly', 'TwoWeekly', 'FourWeekly', 'Yearly'])
          .meta({ description: "The pay schedules' pay frequency" })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'PaySchedule' })

export type PaySchedule = z.infer<typeof PayScheduleSchema>

export const PensionSchema = z
  .object({
    Pension: z
      .object({
        AECompatible: z
          .boolean()
          .meta({ description: "The pensions' a e compatible" })
          .exactOptional(),
        Certification: z
          .enum(['NotSet', 'Set1', 'Set2', 'Set3'])
          .meta({ description: "The pensions' certification" })
          .exactOptional(),
        Code: z.string().meta({ description: "The pensions' code" }).exactOptional(),
        ContributionDeductionDay: z
          .int32()
          .meta({ description: "The pensions' contribution deduction day" })
          .exactOptional(),
        EffectiveDate: z.iso
          .date()
          .meta({ description: "The pensions' effective date" })
          .exactOptional(),
        EmployeeContributionCash: z
          .number()
          .meta({ description: "The pensions' employee contribution cash" })
          .exactOptional(),
        EmployeeContributionPercent: z
          .number()
          .meta({ description: "The pensions' employee contribution percent" })
          .exactOptional(),
        EmployerContributionCash: z
          .number()
          .meta({ description: "The pensions' employer contribution cash" })
          .exactOptional(),
        EmployerContributionPercent: z
          .number()
          .meta({ description: "The pensions' employer contribution percent" })
          .exactOptional(),
        EmployerNiSaving: z
          .boolean()
          .meta({ description: "The pensions' employer ni saving" })
          .exactOptional(),
        EmployerNiSavingPercentage: z
          .number()
          .meta({ description: "The pensions' employer ni saving percentage" })
          .exactOptional(),
        Group: z.string().meta({ description: "The pensions' group" }).exactOptional(),
        LowerThreshold: z
          .number()
          .meta({ description: "The pensions' lower threshold" })
          .exactOptional(),
        MetaData: z.object({}).meta({ description: "The pensions' meta data" }).exactOptional(),
        NextRevisionDate: z.iso
          .date()
          .meta({ description: "The pensions' next revision date" })
          .exactOptional(),
        PensionablePayCodes: z
          .object({ PayCode: z.array(z.string()).exactOptional() })
          .meta({ description: "The pensions' pensionable pay codes" })
          .exactOptional(),
        ProRataMethod: z
          .enum([
            'NotSet',
            'Annual260Days',
            'Annual365Days',
            'AnnualQualifyingDays',
            'DaysPerCalendarMonth',
            'DaysPerTaxPeriod',
            'WorkingDaysPerCalendarMonth',
            'WeekDaysPerCalendarMonth',
          ])
          .meta({ description: "The pensions' pro rata method" })
          .exactOptional(),
        ProviderEmployerRef: z
          .string()
          .meta({ description: "The pensions' provider employer ref" })
          .exactOptional(),
        ProviderName: z
          .string()
          .meta({ description: "The pensions' provider name" })
          .exactOptional(),
        QualifyingPayCodes: z
          .object({ PayCode: z.array(z.string()).exactOptional() })
          .meta({ description: "The pensions' qualifying pay codes" })
          .exactOptional(),
        RasRoundingOverride: z
          .enum([
            'NotSet',
            'PennyUp',
            'PennyDown',
            'Bankers',
            'FiveUp',
            'FiveDown',
            'Floor',
            'Ceiling',
          ])
          .meta({ description: "The pensions' ras rounding override" })
          .exactOptional(),
        Revision: z.int32().meta({ description: "The pensions' revision" }).exactOptional(),
        RoundingOption: z
          .enum([
            'NotSet',
            'PennyUp',
            'PennyDown',
            'Bankers',
            'FiveUp',
            'FiveDown',
            'Floor',
            'Ceiling',
          ])
          .meta({ description: "The pensions' rounding option" })
          .exactOptional(),
        SalarySacrifice: z
          .boolean()
          .meta({ description: "The pensions' salary sacrifice" })
          .exactOptional(),
        SchemeName: z.string().meta({ description: "The pensions' scheme name" }).exactOptional(),
        SubGroup: z.string().meta({ description: "The pensions' sub group" }).exactOptional(),
        TaxationMethod: z
          .enum(['NotSet', 'NetBased', 'ReliefAtSource', 'TaxReliefExcluded'])
          .meta({ description: "The pensions' taxation method" })
          .exactOptional(),
        UpperThreshold: z
          .number()
          .meta({ description: "The pensions' upper threshold" })
          .exactOptional(),
        UseAEThresholds: z
          .boolean()
          .meta({ description: "The pensions' use a e thresholds" })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'Pension' })

export type Pension = z.infer<typeof PensionSchema>

export const PermissionSchema = z
  .object({
    Permission: z
      .object({
        Description: z
          .string()
          .meta({ description: "The permissions' description" })
          .exactOptional(),
        Expression: z.string().meta({ description: "The permissions' expression" }).exactOptional(),
        Name: z.string().meta({ description: "The permissions' name" }).exactOptional(),
        Policy: z
          .enum(['Allow', 'Deny'])
          .meta({ description: "The permissions' policy" })
          .exactOptional(),
        Verbs: z
          .enum(['Read', 'Write', 'Delete', 'All'])
          .meta({ description: "The permissions' verbs" })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'Permission' })

export type Permission = z.infer<typeof PermissionSchema>

export const QuerySchema = z
  .object({
    Query: z
      .object({
        Encoding: z.string().meta({ description: "The querys' encoding" }).exactOptional(),
        ExcludeNullOrEmptyElements: z
          .boolean()
          .meta({ description: "The querys' exclude null or empty elements" })
          .exactOptional(),
        Groups: z
          .object({
            Group: z
              .array(
                z.object({
                  '@GroupName': z
                    .string()
                    .meta({ description: "The entity groups' group name" })
                    .exactOptional(),
                  '@ItemName': z
                    .string()
                    .meta({ description: "The entity groups' item name" })
                    .exactOptional(),
                  '@LoopExpression': z
                    .string()
                    .meta({ description: "The entity groups' loop expression" })
                    .exactOptional(),
                  '@Predicate': z
                    .string()
                    .meta({ description: "The entity groups' predicate" })
                    .exactOptional(),
                  '@Selector': z
                    .string()
                    .meta({ description: "The entity groups' selector" })
                    .exactOptional(),
                  '@UniqueKeyVariable': z
                    .string()
                    .meta({ description: "The entity groups' unique key variable" })
                    .exactOptional(),
                  Condition: z
                    .array(
                      z.object({
                        '@ValueA': z
                          .string()
                          .meta({ description: "The compare condition bases' value a" })
                          .exactOptional(),
                        '@ValueB': z
                          .string()
                          .meta({ description: "The compare condition bases' value b" })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: "The entity groups' conditions" })
                    .exactOptional(),
                  Filter: z
                    .array(
                      z.object({
                        '@IsOr': z
                          .boolean()
                          .meta({ description: "The filter bases' is or" })
                          .exactOptional(),
                        '@Property': z
                          .string()
                          .meta({ description: "The filter bases' property" })
                          .exactOptional(),
                        '@Value': z
                          .string()
                          .meta({ description: "The filter bases' value" })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: "The entity groups' filters" })
                    .exactOptional(),
                  Order: z
                    .array(
                      z.object({
                        '@Property': z
                          .string()
                          .meta({ description: "The order by bases' property" })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: "The entity groups' ordering" })
                    .exactOptional(),
                  Output: z
                    .array(
                      z.object({
                        '@MaxLength': z
                          .string()
                          .meta({ description: "The output bases' max length" })
                          .exactOptional(),
                        '@Output': z
                          .enum([
                            'Element',
                            'Attribute',
                            'Variable',
                            'VariableSum',
                            'VariableAppend',
                            'VariablePrepend',
                            'ElementDatePart',
                            'InnerText',
                          ])
                          .meta({ description: "The output bases' output" })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: "The entity groups' outputs" })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .meta({ description: "The querys' groups" })
          .exactOptional(),
        RootNodeName: z
          .string()
          .meta({ description: "The querys' root node name" })
          .exactOptional(),
        SuppressMetricAttributes: z
          .boolean()
          .meta({ description: "The querys' suppress metric attributes" })
          .exactOptional(),
        Variables: z
          .object({
            Variable: z
              .array(
                z.object({
                  '@Name': z
                    .string()
                    .meta({ description: "The name value pairs' name" })
                    .exactOptional(),
                  '@Value': z
                    .string()
                    .meta({ description: "The name value pairs' value" })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .meta({ description: "The querys' variables" })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'Query' })

export type Query = z.infer<typeof QuerySchema>

export const ReportDefinitionSchema = z
  .object({
    ReportDefinition: z
      .object({
        Active: z.boolean().meta({ description: "The report definitions' active" }).exactOptional(),
        Readonly: z
          .boolean()
          .meta({ description: "The report definitions' readonly" })
          .exactOptional(),
        ReportQuery: z
          .object({
            Encoding: z.string().meta({ description: "The querys' encoding" }).exactOptional(),
            ExcludeNullOrEmptyElements: z
              .boolean()
              .meta({ description: "The querys' exclude null or empty elements" })
              .exactOptional(),
            Groups: z
              .object({
                Group: z
                  .array(
                    z.object({
                      '@GroupName': z
                        .string()
                        .meta({ description: "The entity groups' group name" })
                        .exactOptional(),
                      '@ItemName': z
                        .string()
                        .meta({ description: "The entity groups' item name" })
                        .exactOptional(),
                      '@LoopExpression': z
                        .string()
                        .meta({ description: "The entity groups' loop expression" })
                        .exactOptional(),
                      '@Predicate': z
                        .string()
                        .meta({ description: "The entity groups' predicate" })
                        .exactOptional(),
                      '@Selector': z
                        .string()
                        .meta({ description: "The entity groups' selector" })
                        .exactOptional(),
                      '@UniqueKeyVariable': z
                        .string()
                        .meta({ description: "The entity groups' unique key variable" })
                        .exactOptional(),
                      Condition: z
                        .array(
                          z.object({
                            '@ValueA': z
                              .string()
                              .meta({ description: "The compare condition bases' value a" })
                              .exactOptional(),
                            '@ValueB': z
                              .string()
                              .meta({ description: "The compare condition bases' value b" })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: "The entity groups' conditions" })
                        .exactOptional(),
                      Filter: z
                        .array(
                          z.object({
                            '@IsOr': z
                              .boolean()
                              .meta({ description: "The filter bases' is or" })
                              .exactOptional(),
                            '@Property': z
                              .string()
                              .meta({ description: "The filter bases' property" })
                              .exactOptional(),
                            '@Value': z
                              .string()
                              .meta({ description: "The filter bases' value" })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: "The entity groups' filters" })
                        .exactOptional(),
                      Order: z
                        .array(
                          z.object({
                            '@Property': z
                              .string()
                              .meta({ description: "The order by bases' property" })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: "The entity groups' ordering" })
                        .exactOptional(),
                      Output: z
                        .array(
                          z.object({
                            '@MaxLength': z
                              .string()
                              .meta({ description: "The output bases' max length" })
                              .exactOptional(),
                            '@Output': z
                              .enum([
                                'Element',
                                'Attribute',
                                'Variable',
                                'VariableSum',
                                'VariableAppend',
                                'VariablePrepend',
                                'ElementDatePart',
                                'InnerText',
                              ])
                              .meta({ description: "The output bases' output" })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: "The entity groups' outputs" })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .meta({ description: "The querys' groups" })
              .exactOptional(),
            RootNodeName: z
              .string()
              .meta({ description: "The querys' root node name" })
              .exactOptional(),
            SuppressMetricAttributes: z
              .boolean()
              .meta({ description: "The querys' suppress metric attributes" })
              .exactOptional(),
            Variables: z
              .object({
                Variable: z
                  .array(
                    z.object({
                      '@Name': z
                        .string()
                        .meta({ description: "The name value pairs' name" })
                        .exactOptional(),
                      '@Value': z
                        .string()
                        .meta({ description: "The name value pairs' value" })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .meta({ description: "The querys' variables" })
              .exactOptional(),
          })
          .meta({ description: "The report definitions' report query" })
          .exactOptional(),
        SupportedTransforms: z
          .string()
          .meta({ description: "The report definitions' supported transforms" })
          .exactOptional(),
        Title: z.string().meta({ description: "The report definitions' title" }).exactOptional(),
        Version: z
          .string()
          .meta({ description: "The report definitions' version" })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'ReportDefinition' })

export type ReportDefinition = z.infer<typeof ReportDefinitionSchema>

export const ReportLineSchema = z
  .object({
    ReportLine: z
      .object({
        Description: z
          .string()
          .meta({ description: "The report lines' description" })
          .exactOptional(),
        Generated: z.iso
          .datetime({ offset: true })
          .meta({ description: "The report lines' generated" })
          .exactOptional(),
        TaxMonth: z.int32().meta({ description: "The report lines' tax month" }).exactOptional(),
        TaxYear: z.int32().meta({ description: "The report lines' tax year" }).exactOptional(),
        Value: z.number().meta({ description: "The report lines' value" }).exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'ReportLine' })

export type ReportLine = z.infer<typeof ReportLineSchema>

export const ReportingInstructionSchema = z
  .object({
    ReportingInstruction: z
      .object({
        EndDate: z.iso
          .date()
          .meta({ description: "The reporting instructions' end date" })
          .exactOptional(),
        StartDate: z.iso
          .date()
          .meta({ description: "The reporting instructions' start date" })
          .exactOptional(),
        TaxMonth: z
          .int32()
          .meta({ description: "The reporting instructions' tax month" })
          .exactOptional(),
        TaxYear: z
          .int32()
          .meta({ description: "The reporting instructions' tax year" })
          .exactOptional(),
        Value: z
          .number()
          .meta({ description: "The reporting instructions' value" })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'ReportingInstruction' })

export type ReportingInstruction = z.infer<typeof ReportingInstructionSchema>

export const RtiJobInstructionSchema = z
  .object({
    RtiJobInstruction: z
      .object({
        EarlierTaxYear: z
          .int32()
          .meta({ description: "The rti job instructions' earlier tax year" })
          .exactOptional(),
        Employer: z
          .object({
            '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
            '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
            '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
          })
          .meta({ description: "The rti job instructions' employer" })
          .exactOptional(),
        FinalSubmissionForYear: z
          .boolean()
          .meta({ description: "The rti job instructions' final submission for year" })
          .exactOptional(),
        Generate: z
          .boolean()
          .meta({ description: "The rti job instructions' generate" })
          .exactOptional(),
        HoldingDate: z.iso
          .datetime({ offset: true })
          .meta({ description: "The rti job instructions' holding date" })
          .exactOptional(),
        LateReason: z
          .enum(['A', 'B', 'C', 'D', 'F', 'G', 'H'])
          .meta({ description: "The rti job instructions' late reason" })
          .exactOptional(),
        NoPaymentForPeriodFrom: z.iso
          .date()
          .meta({ description: "The rti job instructions' no payment for period from" })
          .exactOptional(),
        NoPaymentForPeriodTo: z.iso
          .date()
          .meta({ description: "The rti job instructions' no payment for period to" })
          .exactOptional(),
        PaySchedule: z
          .object({
            '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
            '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
            '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
          })
          .meta({ description: "The rti job instructions' pay schedule" })
          .exactOptional(),
        PaymentDate: z.iso
          .date()
          .meta({ description: "The rti job instructions' payment date" })
          .exactOptional(),
        PeriodOfInactivityFrom: z.iso
          .date()
          .meta({ description: "The rti job instructions' period of inactivity from" })
          .exactOptional(),
        PeriodOfInactivityTo: z.iso
          .date()
          .meta({ description: "The rti job instructions' period of inactivity to" })
          .exactOptional(),
        RtiTransaction: z
          .object({
            '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
            '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
            '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
          })
          .meta({ description: "The rti job instructions' rti transaction" })
          .exactOptional(),
        RtiType: z
          .string()
          .meta({ description: "The rti job instructions' rti type" })
          .exactOptional(),
        SchemeCeased: z.iso
          .date()
          .meta({ description: "The rti job instructions' scheme ceased" })
          .exactOptional(),
        TaxMonth: z
          .int32()
          .meta({ description: "The rti job instructions' tax month" })
          .exactOptional(),
        TaxYear: z
          .int32()
          .meta({ description: "The rti job instructions' tax year" })
          .exactOptional(),
        Timestamp: z.iso
          .datetime({ offset: true })
          .meta({ description: "The rti job instructions' timestamp" })
          .exactOptional(),
        Transmit: z
          .boolean()
          .meta({ description: "The rti job instructions' transmit" })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'RtiJobInstruction' })

export type RtiJobInstruction = z.infer<typeof RtiJobInstructionSchema>

export const RtiTransactionBaseSchema = z
  .object({
    RtiTransactionBase: z
      .object({
        EmployerCore: z
          .object({
            '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
            '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
            '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
          })
          .meta({ description: "The rti transaction bases' employer core" })
          .exactOptional(),
        RequestData: z
          .string()
          .meta({ description: "The rti transaction bases' request data" })
          .exactOptional(),
        ResponseData: z
          .string()
          .meta({ description: "The rti transaction bases' response data" })
          .exactOptional(),
        RtiType: z
          .string()
          .meta({ description: "The rti transaction bases' rti type" })
          .exactOptional(),
        TaxYear: z
          .int32()
          .meta({ description: "The rti transaction bases' tax year" })
          .exactOptional(),
        Timestamp: z.iso
          .datetime({ offset: true })
          .meta({ description: "The rti transaction bases' timestamp" })
          .exactOptional(),
        TransactionStatus: z
          .enum([
            'New',
            'RequestGenerated',
            'CompletedWithError',
            'CompletedWithSuccess',
            'TimeOut',
          ])
          .meta({ description: "The rti transaction bases' transaction status" })
          .exactOptional(),
        TransmissionDate: z.iso
          .datetime({ offset: true })
          .meta({ description: "The rti transaction bases' transmission date" })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'RtiTransactionBase' })

export type RtiTransactionBase = z.infer<typeof RtiTransactionBaseSchema>

export const SubContractorSchema = z
  .object({
    SubContractor: z
      .object({
        Address: z
          .object({
            Address1: z.string().meta({ description: "The addresss' line 1" }).exactOptional(),
            Address2: z.string().meta({ description: "The addresss' line 2" }).exactOptional(),
            Address3: z.string().meta({ description: "The addresss' line 3" }).exactOptional(),
            Address4: z.string().meta({ description: "The addresss' line 4" }).exactOptional(),
            Country: z.string().meta({ description: "The addresss' country" }).exactOptional(),
            Postcode: z.string().meta({ description: "The addresss' postcode" }).exactOptional(),
          })
          .meta({ description: "The sub contractors' address" })
          .exactOptional(),
        BankAccount: z
          .object({
            AccountName: z
              .string()
              .meta({ description: "The bank accounts' account name" })
              .exactOptional(),
            AccountNumber: z
              .string()
              .meta({ description: "The bank accounts' account number" })
              .exactOptional(),
            BranchName: z
              .string()
              .meta({ description: "The bank accounts' branch name" })
              .exactOptional(),
            Reference: z
              .string()
              .meta({ description: "The bank accounts' reference" })
              .exactOptional(),
            SortCode: z
              .string()
              .meta({ description: "The bank accounts' sort code" })
              .exactOptional(),
          })
          .meta({ description: "The sub contractors' bank account" })
          .exactOptional(),
        BusinessType: z
          .enum(['SoleTrader', 'Company', 'Partnership', 'Trust'])
          .meta({ description: "The sub contractors' business type" })
          .exactOptional(),
        CompanyName: z
          .string()
          .meta({ description: "The sub contractors' company name" })
          .exactOptional(),
        CompanyRegistrationNumber: z
          .string()
          .meta({ description: "The sub contractors' company registration number" })
          .exactOptional(),
        Deactivated: z
          .boolean()
          .meta({ description: "The sub contractors' deactivated" })
          .exactOptional(),
        EffectiveDate: z.iso
          .date()
          .meta({ description: "The sub contractors' effective date" })
          .exactOptional(),
        FirstName: z
          .string()
          .meta({ description: "The sub contractors' first name" })
          .exactOptional(),
        Initials: z.string().meta({ description: "The sub contractors' initials" }).exactOptional(),
        LastName: z
          .string()
          .meta({ description: "The sub contractors' last name" })
          .exactOptional(),
        MetaData: z
          .object({})
          .meta({ description: "The sub contractors' meta data" })
          .exactOptional(),
        MiddleName: z
          .string()
          .meta({ description: "The sub contractors' middle name" })
          .exactOptional(),
        NextRevisionDate: z.iso
          .date()
          .meta({ description: "The sub contractors' next revision date" })
          .exactOptional(),
        NiNumber: z
          .string()
          .meta({ description: "The sub contractors' ni number" })
          .exactOptional(),
        PartnershipName: z
          .string()
          .meta({ description: "The sub contractors' partnership name" })
          .exactOptional(),
        PartnershipUniqueTaxReference: z
          .string()
          .meta({ description: "The sub contractors' partnership unique tax reference" })
          .exactOptional(),
        PayFrequency: z
          .enum(['Monthly', 'Weekly'])
          .meta({ description: "The sub contractors' pay frequency" })
          .exactOptional(),
        PaymentMethod: z
          .enum(['NotSet', 'Cash', 'Cheque', 'BACS', 'FasterPayments', 'Other'])
          .meta({ description: "The sub contractors' payment method" })
          .exactOptional(),
        Region: z
          .enum(['NotSet', 'England', 'Scotland', 'Wales'])
          .meta({ description: "The sub contractors' region" })
          .exactOptional(),
        Revision: z.int32().meta({ description: "The sub contractors' revision" }).exactOptional(),
        TaxationStatus: z
          .enum(['Unmatched', 'Net', 'Gross'])
          .meta({ description: "The sub contractors' taxation status" })
          .exactOptional(),
        Telephone: z
          .string()
          .meta({ description: "The sub contractors' telephone" })
          .exactOptional(),
        Territory: z
          .literal('UnitedKingdom')
          .meta({ description: "The sub contractors' territory" })
          .exactOptional(),
        Title: z.string().meta({ description: "The sub contractors' title" }).exactOptional(),
        TradingName: z
          .string()
          .meta({ description: "The sub contractors' trading name" })
          .exactOptional(),
        UniqueTaxReference: z
          .string()
          .meta({ description: "The sub contractors' unique tax reference" })
          .exactOptional(),
        VatRegistered: z
          .boolean()
          .meta({ description: "The sub contractors' vat registered" })
          .exactOptional(),
        VatRegistrationNumber: z
          .string()
          .meta({ description: "The sub contractors' vat registration number" })
          .exactOptional(),
        VerificationDate: z.iso
          .datetime({ offset: true })
          .meta({ description: "The sub contractors' verification date" })
          .exactOptional(),
        VerificationNumber: z
          .string()
          .meta({ description: "The sub contractors' verification number" })
          .exactOptional(),
        WorksNumber: z
          .string()
          .meta({ description: "The sub contractors' works number" })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'SubContractor' })

export type SubContractor = z.infer<typeof SubContractorSchema>

export const TagSchema = z
  .object({
    Tag: z
      .object({
        Created: z.iso
          .datetime({ offset: true })
          .meta({ description: "The tags' created" })
          .exactOptional(),
        TaggedItem: z
          .object({
            '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
            '@rel': z.string().meta({ description: "The links' target type" }).exactOptional(),
            '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
          })
          .meta({ description: "The tags' tagged item" })
          .exactOptional(),
        Text: z.string().meta({ description: "The tags' text" }).exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'Tag' })

export type Tag = z.infer<typeof TagSchema>

export const ThirdPartyJobInstructionSchema = z
  .object({
    ThirdPartyJobInstruction: z
      .object({
        EmployerHref: z
          .string()
          .meta({ description: "The third party job instructions' employer href" })
          .exactOptional(),
        HoldingDate: z.iso
          .datetime({ offset: true })
          .meta({ description: "The third party job instructions' holding date" })
          .exactOptional(),
        InstructionType: z
          .string()
          .meta({ description: "The third party job instructions' instruction type" })
          .exactOptional(),
        MetaData: z
          .object({})
          .meta({ description: "The third party job instructions' meta data" })
          .exactOptional(),
        PayLoad: z
          .string()
          .meta({ description: "The third party job instructions' pay load" })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'ThirdPartyJobInstruction' })

export type ThirdPartyJobInstruction = z.infer<typeof ThirdPartyJobInstructionSchema>

export const ThirdPartyTransactionSchema = z.any().meta({ ref: 'ThirdPartyTransaction' })

export type ThirdPartyTransaction = z.infer<typeof ThirdPartyTransactionSchema>

export const TransformDefinitionSchema = z
  .object({
    TransformDefinition: z
      .object({
        Active: z
          .boolean()
          .meta({ description: "The transform definitions' active" })
          .exactOptional(),
        ContentType: z
          .string()
          .meta({ description: "The transform definitions' content type" })
          .exactOptional(),
        Definition: z
          .string()
          .meta({ description: "The transform definitions' definition" })
          .exactOptional(),
        DefinitionType: z
          .string()
          .meta({ description: "The transform definitions' definition type" })
          .exactOptional(),
        Readonly: z
          .boolean()
          .meta({ description: "The transform definitions' readonly" })
          .exactOptional(),
        SupportedReports: z
          .string()
          .meta({ description: "The transform definitions' supported reports" })
          .exactOptional(),
        TaxYear: z
          .int32()
          .meta({ description: "The transform definitions' tax year" })
          .exactOptional(),
        Title: z.string().meta({ description: "The transform definitions' title" }).exactOptional(),
        Version: z
          .string()
          .meta({ description: "The transform definitions' version" })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'TransformDefinition' })

export type TransformDefinition = z.infer<typeof TransformDefinitionSchema>

export const UserSchema = z
  .object({
    User: z
      .object({
        MetaData: z.object({}).meta({ description: "The users' meta data" }).exactOptional(),
        Permissions: z
          .object({
            Permission: z
              .array(
                z.object({
                  '@href': z.string().meta({ description: "The links' href" }).exactOptional(),
                  '@rel': z
                    .string()
                    .meta({ description: "The links' target type" })
                    .exactOptional(),
                  '@title': z.string().meta({ description: "The links' title" }).exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .meta({ description: "The users' permissions" })
          .exactOptional(),
        Roles: z
          .object({ Role: z.array(z.string()).exactOptional() })
          .meta({ description: "The users' roles" })
          .exactOptional(),
        UserIdentifier: z
          .string()
          .meta({ description: "The users' user identifier" })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const AEAssessmentRequestBody = {
  content: { 'application/json': { schema: resolver(AEAssessmentSchema) } },
  description: 'The auto enrolment assessment object.',
  required: true,
}
export const CisInstructionRequestBody = {
  content: { 'application/json': { schema: resolver(CisInstructionSchema) } },
  description: 'The CIS instruction object.',
  required: true,
}
export const CisLineTypeRequestBody = {
  content: { 'application/json': { schema: resolver(CisLineTypeSchema) } },
  description: 'The CIS line type object.',
  required: true,
}
export const EmployeeRequestBody = {
  content: { 'application/json': { schema: resolver(EmployeeSchema) } },
  description: 'The employee object.',
  required: true,
}
export const EmployerRequestBody = {
  content: { 'application/json': { schema: resolver(EmployerSchema) } },
  description: 'The employer object.',
  required: true,
}
export const HolidaySchemeRequestBody = {
  content: { 'application/json': { schema: resolver(HolidaySchemeSchema) } },
  description: 'The holiday scheme object.',
  required: true,
}
export const NominalCodeRequestBody = {
  content: { 'application/json': { schema: resolver(NominalCodeSchema) } },
  description: 'The nominal code object.',
  required: true,
}
export const PayCodeRequestBody = {
  content: { 'application/json': { schema: resolver(PayCodeSchema) } },
  description: 'The pay code object.',
  required: true,
}
export const PayInstructionRequestBody = {
  content: { 'application/json': { schema: resolver(PayInstructionSchema) } },
  description: 'The pay instruction object.',
  required: true,
}
export const PayScheduleRequestBody = {
  content: { 'application/json': { schema: resolver(PayScheduleSchema) } },
  description: 'The pay schedule object.',
  required: true,
}
export const PensionRequestBody = {
  content: { 'application/json': { schema: resolver(PensionSchema) } },
  description: 'The pension object.',
  required: true,
}
export const ReportDefinitionRequestBody = {
  content: { 'application/json': { schema: resolver(ReportDefinitionSchema) } },
  description: 'The report definition object.',
  required: true,
}
export const ReportingInstructionRequestBody = {
  content: { 'application/json': { schema: resolver(ReportingInstructionSchema) } },
  description: 'The reporting instruction object.',
  required: true,
}
export const SubContractorRequestBody = {
  content: { 'application/json': { schema: resolver(SubContractorSchema) } },
  description: 'The sub contractor object.',
  required: true,
}
export const TransformDefinitionRequestBody = {
  content: { 'application/json': { schema: resolver(TransformDefinitionSchema) } },
  description: 'The transform definition object to be executed against the report data.',
  required: true,
}

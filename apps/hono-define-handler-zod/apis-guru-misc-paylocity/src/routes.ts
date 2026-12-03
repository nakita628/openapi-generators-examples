import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AddClientSecretSchema = z
  .object({
    code: z
      .string()
      .meta({
        description:
          "A value sent with the 'ACTION NEEDED: Web Link API Credentials Expiring Soon.' email notification.",
      }),
  })
  .meta({ description: 'The Add Client Secret Request Model' })

export type AddClientSecret = z.infer<typeof AddClientSecretSchema>

export const AdditionalRateSchema = z
  .strictObject({
    changeReason: z
      .string()
      .nullable()
      .meta({
        description:
          'Not required. If populated, must match one of the system coded values available in the Additional Rates Change Reason drop down.<br />',
      })
      .exactOptional(),
    costCenter1: z
      .string()
      .nullable()
      .meta({
        description:
          'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 1 drop down. This cell must be in a text format.<br />',
      })
      .exactOptional(),
    costCenter2: z
      .string()
      .nullable()
      .meta({
        description:
          'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 2 drop down. This cell must be in a text format.<br />',
      })
      .exactOptional(),
    costCenter3: z
      .string()
      .nullable()
      .meta({
        description:
          'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 3 drop down. This cell must be in a text format.<br />',
      })
      .exactOptional(),
    effectiveDate: z
      .string()
      .nullable()
      .meta({ description: 'Required. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />' })
      .exactOptional(),
    endCheckDate: z
      .string()
      .nullable()
      .meta({
        description:
          'Not required. Must match one of the system coded check dates available in the Additional Rates End Check Date drop down. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
      })
      .exactOptional(),
    job: z
      .string()
      .nullable()
      .meta({
        description:
          'Not required. If populated, must match one of the system coded values available in the Additional Rates Job drop down.<br />',
      })
      .exactOptional(),
    rate: z
      .number()
      .nullable()
      .meta({
        description: 'Required. Enter dollar amount that corresponds to the Per selection.<br />',
      })
      .exactOptional(),
    rateCode: z
      .string()
      .nullable()
      .meta({
        description:
          'Required. If populated, must match one of the system coded values available in the Additional Rates Rate Code drop down.<br />',
      })
      .exactOptional(),
    rateNotes: z
      .string()
      .nullable()
      .meta({ description: 'Not required.<br  />Max length: 4000<br />' })
      .exactOptional(),
    ratePer: z
      .string()
      .nullable()
      .meta({ description: 'Required. Valid values are HOUR or WEEK.<br />' })
      .exactOptional(),
    shift: z
      .string()
      .nullable()
      .meta({
        description:
          'Not required. If populated, must match one of the system coded values available in the Additional Rates Shift drop down.<br />',
      })
      .exactOptional(),
  })
  .meta({ description: 'The additional pay rate model' })

export type AdditionalRate = z.infer<typeof AdditionalRateSchema>

export const BenefitSetupSchema = z
  .strictObject({
    benefitClass: z
      .string()
      .nullable()
      .meta({
        description:
          'Benefit Class code. Values are configured in Web Pay Company > Setup > Benefits > Classes.<br  />Max length: 30',
      })
      .exactOptional(),
    benefitClassEffectiveDate: z
      .string()
      .nullable()
      .meta({
        description:
          'Date when Benefit Class takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
      })
      .exactOptional(),
    benefitSalary: z
      .number()
      .nullable()
      .meta({ description: 'Salary used to configure benefits.<br  />Decimal(12,2)' })
      .exactOptional(),
    benefitSalaryEffectiveDate: z
      .string()
      .nullable()
      .meta({
        description:
          'Date when Benefit Salary takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
      })
      .exactOptional(),
    doNotApplyAdministrativePeriod: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Applicable only for HR Enhanced clients and Benefit Classes with ACA Employment Type of Full Time.',
      })
      .exactOptional(),
    isMeasureAcaEligibility: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Only valid for HR Enhanced clients and Benefit Classes that are ACA Employment Type of Full Time.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The benefit setup model' })

export type BenefitSetup = z.infer<typeof BenefitSetupSchema>

export const ClientCredentialsResponseSchema = z
  .strictObject({
    clientSecret: z
      .string()
      .nullable()
      .meta({ description: "The client's secret" })
      .exactOptional(),
    clientSecretExpirationDate: z
      .string()
      .nullable()
      .meta({ description: "The client's secret expiration date" })
      .exactOptional(),
  })
  .meta({ description: 'The Client Credentials Response Model' })

export type ClientCredentialsResponse = z.infer<typeof ClientCredentialsResponseSchema>

export const CompanyCodesSchema = z
  .strictObject({
    code: z
      .string()
      .nullable()
      .meta({ description: 'Code.<br  /> Max length: 40' })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'Description. <br  /> Max length: 150' })
      .exactOptional(),
  })
  .meta({ description: 'The Company Codes model' })

export type CompanyCodes = z.infer<typeof CompanyCodesSchema>

export const CustomFieldDefinitionSchema = z
  .object({
    category: z.string().meta({ description: 'The custom field category.' }).exactOptional(),
    defaultValue: z
      .string()
      .meta({ description: 'Specifies the default value of the custom field.' })
      .exactOptional(),
    isRequired: z
      .boolean()
      .meta({ description: 'Indicates whether the custom field is required.' })
      .exactOptional(),
    label: z.string().meta({ description: 'The custom field label.' }).exactOptional(),
    type: z.string().meta({ description: 'The custom field type.' }).exactOptional(),
    values: z
      .array(
        z
          .object({
            code: z.string().meta({ description: 'The custom field code.' }).exactOptional(),
            description: z
              .string()
              .meta({ description: 'The custom field description.' })
              .exactOptional(),
          })
          .meta({ description: '' }),
      )
      .meta({ description: 'A set of values that are applicable to the custom field.' })
      .exactOptional(),
  })
  .meta({ description: '' })

export type CustomFieldDefinition = z.infer<typeof CustomFieldDefinitionSchema>

export const DirectDepositSchema = z
  .strictObject({
    additionalDirectDeposit: z
      .array(
        z
          .strictObject({
            accountNumber: z
              .string()
              .nullable()
              .meta({
                description:
                  'Account number, entered without special characters and spaces. <br  />Max length: 17<br />',
              })
              .exactOptional(),
            accountType: z
              .string()
              .nullable()
              .meta({
                description:
                  'Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br   />Max length: 1<br />',
              })
              .exactOptional(),
            amount: z
              .number()
              .nullable()
              .meta({
                description:
                  'Amount value to be deposited to the account.<br  />Decimal (12,2)<br />',
              })
              .exactOptional(),
            amountType: z
              .string()
              .nullable()
              .meta({
                description:
                  'Amount type to indicate the context of the amount. Common values are *F* (FLAT), *F-* (Net Minus), *P* (Percent). <br  /> Max length: 5<br />',
              })
              .exactOptional(),
            blockSpecial: z
              .boolean()
              .nullable()
              .meta({
                description:
                  'Indicates if direct deposit should be blocked when special check types such as Bonus are processed.<br />',
              })
              .exactOptional(),
            isSkipPreNote: z
              .boolean()
              .nullable()
              .meta({ description: 'Indicates if account will not pre-note.<br />' })
              .exactOptional(),
            nameOnAccount: z
              .string()
              .nullable()
              .meta({
                description:
                  "Name on the bank account. Defaults to employee's name. <br  />Max length: 30<br />",
              })
              .exactOptional(),
            preNoteDate: z
              .string()
              .nullable()
              .meta({
                description:
                  'Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
              })
              .exactOptional(),
            routingNumber: z
              .string()
              .nullable()
              .meta({
                description:
                  'ABA Transit Routing Number, entered without dashes or spaces. <br  />Max length: 9<br />',
              })
              .exactOptional(),
          })
          .meta({ description: 'The additional direct deposit model' }),
      )
      .meta({ description: 'Additional Direct Deposits that are not the main Direct Deposit.' })
      .exactOptional(),
    mainDirectDeposit: z
      .strictObject({
        accountNumber: z
          .string()
          .nullable()
          .meta({
            description:
              'Account number, entered without special characters and spaces. <br  />Max length: 17',
          })
          .exactOptional(),
        accountType: z
          .string()
          .nullable()
          .meta({
            description:
              'Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br   />Max length: 1',
          })
          .exactOptional(),
        blockSpecial: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Indicates if direct deposit should be blocked when special check types such as Bonus are processed.<br />',
          })
          .exactOptional(),
        isSkipPreNote: z
          .boolean()
          .nullable()
          .meta({ description: 'Indicates if account will not pre-note.' })
          .exactOptional(),
        nameOnAccount: z
          .string()
          .nullable()
          .meta({
            description:
              "Name on the bank account. Defaults to employee's name. <br  />Max length: 30<br />",
          })
          .exactOptional(),
        preNoteDate: z
          .string()
          .nullable()
          .meta({
            description:
              'Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
          })
          .exactOptional(),
        routingNumber: z
          .string()
          .nullable()
          .meta({
            description:
              'ABA Transit Routing Number, entered without dashes or spaces. <br  />Max length: 9',
          })
          .exactOptional(),
      })
      .meta({ description: 'The main Direct Deposit account.' })
      .exactOptional(),
  })
  .meta({ description: 'The Direct Deposit model' })

export type DirectDeposit = z.infer<typeof DirectDepositSchema>

export const EarningSchema = z
  .strictObject({
    agency: z
      .string()
      .nullable()
      .meta({
        description:
          'Third-party agency associated with earning. Must match Company setup.<br  />Max length: 10',
      })
      .exactOptional(),
    amount: z
      .number()
      .nullable()
      .meta({
        description:
          'Value that matches CalculationCode to add to gross wages. For percentage (%), enter whole number (10 = 10%).  <br  />Decimal(12,2)',
      })
      .exactOptional(),
    annualMaximum: z
      .number()
      .nullable()
      .meta({
        description:
          'Year to Date dollar amount not to be exceeded for an earning in the calendar year. Used only with company driven maximums. <br  />Decimal(12,2)',
      })
      .exactOptional(),
    calculationCode: z
      .string()
      .nullable()
      .meta({
        description:
          'Defines how earnings are calculated. Common values are *% (percentage of gross), flat (flat dollar amount)*. Defaulted to the Company setup calcCode for earning. <br  />Max length: 20',
      })
      .exactOptional(),
    costCenter1: z
      .string()
      .nullable()
      .meta({
        description:
          'Cost Center associated with earning. Must match Company setup.<br  /> Max length: 10',
      })
      .exactOptional(),
    costCenter2: z
      .string()
      .nullable()
      .meta({
        description:
          'Cost Center associated with earning. Must match Company setup.<br  /> Max length: 10',
      })
      .exactOptional(),
    costCenter3: z
      .string()
      .nullable()
      .meta({
        description:
          'Cost Center associated with earning. Must match Company setup.<br  /> Max length: 10',
      })
      .exactOptional(),
    earningCode: z
      .string()
      .nullable()
      .meta({ description: 'Earning code. Must match Company setup. <br  />Max length: 10' }),
    effectiveDate: z
      .string()
      .nullable()
      .meta({
        description:
          'Date earning is active. Defaulted to run date or check date based on Company setup. Common formats are MM-DD-CCYY, CCYY-MM-DD.',
      })
      .exactOptional(),
    endDate: z
      .string()
      .nullable()
      .meta({ description: 'Stop date of an earning. Common formats are MM-DD-CCYY, CCYY-MM-DD.' })
      .exactOptional(),
    frequency: z
      .string()
      .nullable()
      .meta({
        description:
          'Needed if earning is applied differently from the payroll frequency (one time earning for example).<br  /> Max length: 5',
      })
      .exactOptional(),
    goal: z
      .number()
      .nullable()
      .meta({
        description:
          'Dollar amount. The employee earning will stop when the goal amount is reached.<br  /> Decimal(12,2)',
      })
      .exactOptional(),
    hoursOrUnits: z
      .number()
      .nullable()
      .meta({
        description:
          'The value is used in conjunction with the Rate field. When entering Group Term Life Insurance (GTL), it should contain the full amount of the group term life insurance policy. <br  /> Decimal(12,2)',
      })
      .exactOptional(),
    isSelfInsured: z
      .boolean()
      .nullable()
      .meta({ description: 'Used for ACA. If not entered, defaulted to Company earning setup.' })
      .exactOptional(),
    jobCode: z
      .string()
      .nullable()
      .meta({
        description:
          'Job code associated with earnings. Must match Company setup.<br  /> Max length: 20',
      })
      .exactOptional(),
    miscellaneousInfo: z
      .string()
      .nullable()
      .meta({
        description:
          'Information to print on the check stub if agency is set up for this earning. <br  />Max length: 50',
      })
      .exactOptional(),
    paidTowardsGoal: z
      .number()
      .nullable()
      .meta({ description: 'Amount already paid to employee toward goal. <br  /> Decimal(12,2)' })
      .exactOptional(),
    payPeriodMaximum: z
      .number()
      .nullable()
      .meta({
        description: 'Maximum amount of the earning on a single paycheck. <br  /> Decimal(12,2)',
      })
      .exactOptional(),
    payPeriodMinimum: z
      .number()
      .nullable()
      .meta({
        description: 'Minimum amount of the earning on a single paycheck. <br  /> Decimal(12,2)',
      })
      .exactOptional(),
    rate: z
      .number()
      .nullable()
      .meta({
        description:
          'Rate is used in conjunction with the hoursOrUnits field. <br  /> Decimal(12,2)',
      })
      .exactOptional(),
    rateCode: z
      .string()
      .nullable()
      .meta({
        description:
          'Rate Code applies to additional pay rates entered for an employee. Must match Company setup. <br  /> Max length: 10',
      })
      .exactOptional(),
    startDate: z
      .string()
      .nullable()
      .meta({
        description:
          'Start date of an earning based on payroll calendar. Common formats are MM-DD-CCYY, CCYY-MM-DD.',
      }),
  })
  .meta({ description: 'The employee earning model' })

export type Earning = z.infer<typeof EarningSchema>

export const EmergencyContactSchema = z
  .strictObject({
    address1: z.string().nullable().meta({ description: '1st address line.' }).exactOptional(),
    address2: z.string().nullable().meta({ description: '2nd address line.' }).exactOptional(),
    city: z.string().nullable().meta({ description: 'City.' }).exactOptional(),
    country: z.string().nullable().meta({ description: 'County.' }).exactOptional(),
    county: z
      .string()
      .nullable()
      .meta({
        description:
          'Country.  Must be a valid 3 character country code.  Common values are *USA* (United States), *CAN* (Canada).',
      })
      .exactOptional(),
    email: z
      .string()
      .nullable()
      .meta({ description: 'Contact email.  Must be valid email address format.' })
      .exactOptional(),
    firstName: z
      .string()
      .nullable()
      .meta({ description: 'Required. Contact first name. <br  />Max length: 40' }),
    homePhone: z
      .string()
      .nullable()
      .meta({
        description:
          'Contact Home Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
      })
      .exactOptional(),
    lastName: z
      .string()
      .nullable()
      .meta({ description: 'Required. Contact last name. <br  />Max length: 40' }),
    mobilePhone: z
      .string()
      .nullable()
      .meta({
        description:
          'Contact Mobile Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
      })
      .exactOptional(),
    notes: z
      .string()
      .nullable()
      .meta({ description: 'Notes. <br  />Max length: 1000' })
      .exactOptional(),
    pager: z
      .string()
      .nullable()
      .meta({
        description:
          'Contact Pager.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
      })
      .exactOptional(),
    primaryPhone: z
      .string()
      .nullable()
      .meta({
        description:
          'Required. Contact primary phone type.  Must match Company setup.  Valid  values are H (Home), M (Mobile), P (Pager), W (Work)',
      })
      .exactOptional(),
    priority: z
      .string()
      .nullable()
      .meta({
        description:
          'Required. Contact priority. Valid values are *P* (Primary) or *S* (Secondary).',
      })
      .exactOptional(),
    relationship: z
      .string()
      .nullable()
      .meta({
        description:
          'Required. Contact relationship.  Must match Company setup.  Common values are Spouse, Mother, Father.',
      })
      .exactOptional(),
    state: z
      .string()
      .nullable()
      .meta({
        description:
          'State or Province.  If U.S. address, must be valid 2 character state code.  Common values are *IL* (Illinois), *CA* (California).',
      })
      .exactOptional(),
    syncEmployeeInfo: z
      .boolean()
      .meta({ description: 'Valid values are *true* or *false*.' })
      .exactOptional(),
    workExtension: z.string().nullable().meta({ description: 'Work Extension.' }).exactOptional(),
    workPhone: z
      .string()
      .nullable()
      .meta({
        description:
          'Contact Work Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
      })
      .exactOptional(),
    zip: z
      .string()
      .nullable()
      .meta({ description: 'Postal code.  If U.S. address, must be a valid zip code.' })
      .exactOptional(),
  })
  .meta({ description: 'The emergency contact model' })

export type EmergencyContact = z.infer<typeof EmergencyContactSchema>

export const EmployeeSchema = z
  .strictObject({
    additionalDirectDeposit: z
      .array(
        z
          .strictObject({
            accountNumber: z
              .string()
              .nullable()
              .meta({
                description:
                  'Account number, entered without special characters and spaces. <br  />Max length: 17<br />',
              })
              .exactOptional(),
            accountType: z
              .string()
              .nullable()
              .meta({
                description:
                  'Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br   />Max length: 1<br />',
              })
              .exactOptional(),
            amount: z
              .number()
              .nullable()
              .meta({
                description:
                  'Amount value to be deposited to the account.<br  />Decimal (12,2)<br />',
              })
              .exactOptional(),
            amountType: z
              .string()
              .nullable()
              .meta({
                description:
                  'Amount type to indicate the context of the amount. Common values are *F* (FLAT), *F-* (Net Minus), *P* (Percent). <br  /> Max length: 5<br />',
              })
              .exactOptional(),
            blockSpecial: z
              .boolean()
              .nullable()
              .meta({
                description:
                  'Indicates if direct deposit should be blocked when special check types such as Bonus are processed.<br />',
              })
              .exactOptional(),
            isSkipPreNote: z
              .boolean()
              .nullable()
              .meta({ description: 'Indicates if account will not pre-note.<br />' })
              .exactOptional(),
            nameOnAccount: z
              .string()
              .nullable()
              .meta({
                description:
                  "Name on the bank account. Defaults to employee's name. <br  />Max length: 30<br />",
              })
              .exactOptional(),
            preNoteDate: z
              .string()
              .nullable()
              .meta({
                description:
                  'Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
              })
              .exactOptional(),
            routingNumber: z
              .string()
              .nullable()
              .meta({
                description:
                  'ABA Transit Routing Number, entered without dashes or spaces. <br  />Max length: 9<br />',
              })
              .exactOptional(),
          })
          .meta({ description: 'The additional direct deposit model' }),
      )
      .max(19)
      .meta({
        description:
          'Add up to 19 direct deposit accounts in addition to the main direct deposit account. IMPORTANT: A direct deposit update will remove ALL existing main and additional direct deposit information in WebPay and replace with information provided on the request. GET API will not return direct deposit data.',
      })
      .exactOptional(),
    additionalRate: z
      .array(
        z
          .strictObject({
            changeReason: z
              .string()
              .nullable()
              .meta({
                description:
                  'Not required. If populated, must match one of the system coded values available in the Additional Rates Change Reason drop down.<br />',
              })
              .exactOptional(),
            costCenter1: z
              .string()
              .nullable()
              .meta({
                description:
                  'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 1 drop down. This cell must be in a text format.<br />',
              })
              .exactOptional(),
            costCenter2: z
              .string()
              .nullable()
              .meta({
                description:
                  'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 2 drop down. This cell must be in a text format.<br />',
              })
              .exactOptional(),
            costCenter3: z
              .string()
              .nullable()
              .meta({
                description:
                  'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 3 drop down. This cell must be in a text format.<br />',
              })
              .exactOptional(),
            effectiveDate: z
              .string()
              .nullable()
              .meta({
                description: 'Required. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
              })
              .exactOptional(),
            endCheckDate: z
              .string()
              .nullable()
              .meta({
                description:
                  'Not required. Must match one of the system coded check dates available in the Additional Rates End Check Date drop down. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
              })
              .exactOptional(),
            job: z
              .string()
              .nullable()
              .meta({
                description:
                  'Not required. If populated, must match one of the system coded values available in the Additional Rates Job drop down.<br />',
              })
              .exactOptional(),
            rate: z
              .number()
              .nullable()
              .meta({
                description:
                  'Required. Enter dollar amount that corresponds to the Per selection.<br />',
              })
              .exactOptional(),
            rateCode: z
              .string()
              .nullable()
              .meta({
                description:
                  'Required. If populated, must match one of the system coded values available in the Additional Rates Rate Code drop down.<br />',
              })
              .exactOptional(),
            rateNotes: z
              .string()
              .nullable()
              .meta({ description: 'Not required.<br  />Max length: 4000<br />' })
              .exactOptional(),
            ratePer: z
              .string()
              .nullable()
              .meta({ description: 'Required. Valid values are HOUR or WEEK.<br />' })
              .exactOptional(),
            shift: z
              .string()
              .nullable()
              .meta({
                description:
                  'Not required. If populated, must match one of the system coded values available in the Additional Rates Shift drop down.<br />',
              })
              .exactOptional(),
          })
          .meta({ description: 'The additional pay rate model' }),
      )
      .meta({ description: 'Add Additional Rates.' })
      .exactOptional(),
    benefitSetup: z
      .strictObject({
        benefitClass: z
          .string()
          .nullable()
          .meta({
            description:
              'Benefit Class code. Values are configured in Web Pay Company > Setup > Benefits > Classes.<br  />Max length: 30',
          })
          .exactOptional(),
        benefitClassEffectiveDate: z
          .string()
          .nullable()
          .meta({
            description:
              'Date when Benefit Class takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
          })
          .exactOptional(),
        benefitSalary: z
          .number()
          .nullable()
          .meta({ description: 'Salary used to configure benefits.<br  />Decimal(12,2)' })
          .exactOptional(),
        benefitSalaryEffectiveDate: z
          .string()
          .nullable()
          .meta({
            description:
              'Date when Benefit Salary takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
          })
          .exactOptional(),
        doNotApplyAdministrativePeriod: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Applicable only for HR Enhanced clients and Benefit Classes with ACA Employment Type of Full Time.',
          })
          .exactOptional(),
        isMeasureAcaEligibility: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Only valid for HR Enhanced clients and Benefit Classes that are ACA Employment Type of Full Time.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          ' Add or update setup values used for employee benefits integration, insurance plan settings, and ACA reporting.',
      })
      .exactOptional(),
    birthDate: z
      .string()
      .nullable()
      .meta({
        description: 'Employee birthdate. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
      })
      .exactOptional(),
    coEmpCode: z
      .string()
      .nullable()
      .meta({ description: 'Unique idenifier for SSO.<br  />Max length: 20' })
      .exactOptional(),
    companyFEIN: z
      .string()
      .nullable()
      .meta({
        description:
          'Company FEIN as defined in Web Pay, applicable with GET requests only.<br  /> Max length: 20',
      })
      .exactOptional(),
    companyName: z
      .string()
      .nullable()
      .meta({
        description:
          'Company name as defined in Web Pay, applicable with GET requests only.<br  /> Max length: 50',
      })
      .exactOptional(),
    currency: z
      .string()
      .nullable()
      .meta({ description: 'Employee is paid in this currency. <br  />Max length: 30' })
      .exactOptional(),
    customBooleanFields: z
      .array(
        z
          .strictObject({
            category: z
              .literal('PayrollAndHR')
              .meta({
                description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
              }),
            label: z
              .string()
              .nullable()
              .meta({
                description:
                  'The custom field label whose value is to be added/updated. Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
              }),
            value: z.boolean().nullable().meta({ description: 'The custom boolean field value.' }),
          })
          .meta({ description: '' }),
      )
      .max(8)
      .meta({ description: 'Up to 8 custom fields of boolean (checkbox) type value.' })
      .exactOptional(),
    customDateFields: z
      .array(
        z
          .strictObject({
            category: z
              .literal('PayrollAndHR')
              .meta({
                description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
              }),
            label: z
              .string()
              .nullable()
              .meta({
                description:
                  'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
              }),
            value: z
              .string()
              .nullable()
              .meta({
                description:
                  'The custom date field value.  Common formats include MM-DD-CCYY, CCYY-MM-DD.',
              }),
          })
          .meta({ description: '' }),
      )
      .max(8)
      .meta({ description: 'Up to 8 custom fields of the date type value.' })
      .exactOptional(),
    customDropDownFields: z
      .array(
        z
          .strictObject({
            category: z
              .literal('PayrollAndHR')
              .meta({
                description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
              }),
            label: z
              .string()
              .nullable()
              .meta({
                description:
                  'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
              }),
            value: z
              .string()
              .nullable()
              .meta({
                description:
                  'The custom dropdown field value.  Values are configured in Web Pay Company > Setup > List Values > Lookup Values > Custom Fields: PayrollAndHR.  Max length: 10.',
              }),
          })
          .meta({ description: '' }),
      )
      .max(8)
      .meta({ description: 'Up to 8 custom fields of the dropdown type value.' })
      .exactOptional(),
    customNumberFields: z
      .array(
        z
          .strictObject({
            category: z
              .literal('PayrollAndHR')
              .meta({
                description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
              }),
            label: z
              .string()
              .nullable()
              .meta({
                description:
                  'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
              }),
            value: z
              .number()
              .nullable()
              .meta({ description: 'The custom number field value.  Decimal (18,6).' }),
          })
          .meta({ description: '' }),
      )
      .max(8)
      .meta({ description: 'Up to 8 custom fields of numeric type value.' })
      .exactOptional(),
    customTextFields: z
      .array(
        z
          .strictObject({
            category: z
              .literal('PayrollAndHR')
              .meta({
                description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
              }),
            label: z
              .string()
              .nullable()
              .meta({
                description:
                  'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
              }),
            value: z
              .string()
              .nullable()
              .meta({ description: 'The custom text field value.  Max length: 255.' }),
          })
          .meta({ description: '' }),
      )
      .max(8)
      .meta({ description: 'Up to 8 custom fields of text type value.' })
      .exactOptional(),
    departmentPosition: z
      .strictObject({
        changeReason: z
          .string()
          .nullable()
          .meta({
            description:
              'Employee department/position change reason. Must match Company setup. <br  />Max length: 15',
          })
          .exactOptional(),
        clockBadgeNumber: z
          .string()
          .nullable()
          .meta({
            description:
              'Employee clock badge number. Defaults to employeeId. <br  />Max length: 10',
          })
          .exactOptional(),
        costCenter1: z
          .string()
          .nullable()
          .meta({
            description:
              'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
          })
          .exactOptional(),
        costCenter2: z
          .string()
          .nullable()
          .meta({
            description:
              'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
          })
          .exactOptional(),
        costCenter3: z
          .string()
          .nullable()
          .meta({
            description:
              'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
          })
          .exactOptional(),
        effectiveDate: z
          .string()
          .nullable()
          .meta({
            description:
              'The date the position takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
          })
          .exactOptional(),
        employeeType: z
          .string()
          .nullable()
          .meta({
            description:
              'Employee current employment type. Common values *RFT (Regular Full Time), RPT (Regular Part Time), SNL (Seasonal), TFT (Temporary Full Time), TPT (Temporary Part Time)*. <br  />Max length: 10',
          })
          .exactOptional(),
        equalEmploymentOpportunityClass: z
          .string()
          .nullable()
          .meta({
            description:
              'Values are configured in Company > Setup > HR > EEO Classes.<br  /> Max length: 10',
          })
          .exactOptional(),
        isMinimumWageExempt: z
          .boolean()
          .nullable()
          .meta({ description: 'Indicates if employee is exempt from minimum wage.' })
          .exactOptional(),
        isOvertimeExempt: z
          .boolean()
          .nullable()
          .meta({ description: 'Indicates if employee is exempt from overtime.' })
          .exactOptional(),
        isSupervisorReviewer: z
          .boolean()
          .nullable()
          .meta({ description: 'Indicates if employee is a supervisor or reviewer.' })
          .exactOptional(),
        isUnionDuesCollected: z
          .boolean()
          .nullable()
          .meta({ description: 'Indicates if union dues are collected.' })
          .exactOptional(),
        isUnionInitiationCollected: z
          .boolean()
          .nullable()
          .meta({ description: 'Indicates if initiations fees are collected.' })
          .exactOptional(),
        jobTitle: z
          .string()
          .nullable()
          .meta({ description: 'Employee current job title. <br  />Max length: 50' })
          .exactOptional(),
        payGroup: z
          .string()
          .nullable()
          .meta({
            description: 'Employee pay group. Must match Company setup. <br  /> Max length: 20',
          })
          .exactOptional(),
        positionCode: z
          .string()
          .nullable()
          .meta({
            description: 'Employee position code. Must match Company setup.<br  />Max length: 20',
          })
          .exactOptional(),
        reviewerCompanyNumber: z
          .string()
          .nullable()
          .meta({ description: 'Company number of reviewer.<br />Max length: 9' })
          .exactOptional(),
        reviewerEmployeeId: z
          .string()
          .nullable()
          .meta({ description: 'Employee id of the reviewer.<br />Max length: 10' })
          .exactOptional(),
        shift: z
          .string()
          .nullable()
          .meta({ description: 'Employee work shift.<br  />Max length: 255' })
          .exactOptional(),
        supervisorCompanyNumber: z
          .string()
          .nullable()
          .meta({
            description:
              "Supervisor's company number. Defaults to employee company number.<br  />Max length: 9",
          })
          .exactOptional(),
        supervisorEmployeeId: z
          .string()
          .nullable()
          .meta({ description: 'EmployeeId of the supervisor. <br  />Max length: 10' })
          .exactOptional(),
        tipped: z
          .string()
          .nullable()
          .meta({ description: 'Indicates if employee receives tips.' })
          .exactOptional(),
        unionAffiliationDate: z
          .string()
          .nullable()
          .meta({
            description:
              'Employee union affiliation effective date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
          })
          .exactOptional(),
        unionCode: z
          .string()
          .nullable()
          .meta({
            description: 'Employee union code. Must match Company setup. <br  />Max length: 10',
          })
          .exactOptional(),
        unionPosition: z
          .string()
          .nullable()
          .meta({
            description: 'Employee union position. Must match Company setup. <br  />Max length: 30',
          })
          .exactOptional(),
        workersCompensation: z
          .string()
          .nullable()
          .meta({
            description:
              'Employee worker compensation code. Must match Company setup.<br  /> Max length: 10',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Add or update home department cost center, position, supervisor, reviewer, employment type, EEO class, pay settings, and union information.',
      })
      .exactOptional(),
    disabilityDescription: z
      .string()
      .nullable()
      .meta({ description: 'Indicates if employee has disability status.' })
      .exactOptional(),
    emergencyContacts: z
      .array(
        z
          .strictObject({
            address1: z
              .string()
              .nullable()
              .meta({ description: '1st address line.' })
              .exactOptional(),
            address2: z
              .string()
              .nullable()
              .meta({ description: '2nd address line.' })
              .exactOptional(),
            city: z.string().nullable().meta({ description: 'City.' }).exactOptional(),
            country: z.string().nullable().meta({ description: 'County.' }).exactOptional(),
            county: z
              .string()
              .nullable()
              .meta({
                description:
                  'Country.  Must be a valid 3 character country code.  Common values are *USA* (United States), *CAN* (Canada).',
              })
              .exactOptional(),
            email: z
              .string()
              .nullable()
              .meta({ description: 'Contact email.  Must be valid email address format.' })
              .exactOptional(),
            firstName: z
              .string()
              .nullable()
              .meta({ description: 'Required. Contact first name. <br  />Max length: 40' }),
            homePhone: z
              .string()
              .nullable()
              .meta({
                description:
                  'Contact Home Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
              })
              .exactOptional(),
            lastName: z
              .string()
              .nullable()
              .meta({ description: 'Required. Contact last name. <br  />Max length: 40' }),
            mobilePhone: z
              .string()
              .nullable()
              .meta({
                description:
                  'Contact Mobile Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
              })
              .exactOptional(),
            notes: z
              .string()
              .nullable()
              .meta({ description: 'Notes. <br  />Max length: 1000' })
              .exactOptional(),
            pager: z
              .string()
              .nullable()
              .meta({
                description:
                  'Contact Pager.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
              })
              .exactOptional(),
            primaryPhone: z
              .string()
              .nullable()
              .meta({
                description:
                  'Required. Contact primary phone type.  Must match Company setup.  Valid  values are H (Home), M (Mobile), P (Pager), W (Work)',
              })
              .exactOptional(),
            priority: z
              .string()
              .nullable()
              .meta({
                description:
                  'Required. Contact priority. Valid values are *P* (Primary) or *S* (Secondary).',
              })
              .exactOptional(),
            relationship: z
              .string()
              .nullable()
              .meta({
                description:
                  'Required. Contact relationship.  Must match Company setup.  Common values are Spouse, Mother, Father.',
              })
              .exactOptional(),
            state: z
              .string()
              .nullable()
              .meta({
                description:
                  'State or Province.  If U.S. address, must be valid 2 character state code.  Common values are *IL* (Illinois), *CA* (California).',
              })
              .exactOptional(),
            syncEmployeeInfo: z
              .boolean()
              .meta({ description: 'Valid values are *true* or *false*.' })
              .exactOptional(),
            workExtension: z
              .string()
              .nullable()
              .meta({ description: 'Work Extension.' })
              .exactOptional(),
            workPhone: z
              .string()
              .nullable()
              .meta({
                description:
                  'Contact Work Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
              })
              .exactOptional(),
            zip: z
              .string()
              .nullable()
              .meta({ description: 'Postal code.  If U.S. address, must be a valid zip code.' })
              .exactOptional(),
          })
          .meta({ description: 'The emergency contact model' }),
      )
      .meta({ description: 'Add or update Emergency Contacts.' })
      .exactOptional(),
    employeeId: z
      .string()
      .nullable()
      .meta({
        description:
          'Leave blank to have Web Pay automatically assign the next available employee ID.<br  />Max length: 9',
      })
      .exactOptional(),
    ethnicity: z
      .string()
      .nullable()
      .meta({ description: 'Employee ethnicity.<br  /> Max length: 10' })
      .exactOptional(),
    federalTax: z
      .strictObject({
        amount: z
          .number()
          .nullable()
          .meta({ description: 'Tax amount. <br  />Decimal (12,2)' })
          .exactOptional(),
        deductionsAmount: z
          .number()
          .meta({
            description:
              'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
          })
          .exactOptional(),
        dependentsAmount: z
          .number()
          .meta({
            description:
              'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
          })
          .exactOptional(),
        exemptions: z
          .number()
          .nullable()
          .meta({ description: 'Federal tax exemptions value. <br  />Decimal (12,2)' })
          .exactOptional(),
        filingStatus: z
          .string()
          .nullable()
          .meta({
            description:
              'Employee federal filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
          })
          .exactOptional(),
        higherRate: z
          .boolean()
          .meta({
            description:
              'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
          })
          .exactOptional(),
        otherIncomeAmount: z
          .number()
          .meta({
            description:
              'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
          })
          .exactOptional(),
        percentage: z
          .number()
          .nullable()
          .meta({ description: 'Tax percentage. <br  />Decimal (12,2)' })
          .exactOptional(),
        taxCalculationCode: z
          .string()
          .nullable()
          .meta({
            description:
              'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
          })
          .exactOptional(),
        w4FormYear: z
          .int()
          .meta({ description: 'The federal W4 form year <br  />Integer' })
          .exactOptional(),
      })
      .meta({
        description:
          'Add or update federal tax amount type (taxCalculationCode), amount or percentage, filing status, and exemptions.',
      })
      .exactOptional(),
    firstName: z
      .string()
      .nullable()
      .meta({ description: 'Employee first name. <br  />Max length: 40' })
      .exactOptional(),
    gender: z
      .string()
      .nullable()
      .meta({
        description:
          'Employee gender. Common values *M* (Male), *F* (Female). <br  />Max length: 1',
      })
      .exactOptional(),
    homeAddress: z
      .strictObject({
        address1: z
          .string()
          .nullable()
          .meta({ description: '1st address line.<br  /> Max length: 40' })
          .exactOptional(),
        address2: z
          .string()
          .nullable()
          .meta({ description: '2nd address line. <br  /> Max length: 40' })
          .exactOptional(),
        city: z
          .string()
          .nullable()
          .meta({ description: 'City.<br  /> Max length: 40' })
          .exactOptional(),
        country: z
          .string()
          .nullable()
          .meta({ description: 'Country.<br  /> Max length: 30' })
          .exactOptional(),
        county: z
          .string()
          .nullable()
          .meta({ description: 'County.<br  /> Max length: 30' })
          .exactOptional(),
        emailAddress: z
          .string()
          .nullable()
          .meta({ description: 'Email. <br  />Max length: 50' })
          .exactOptional(),
        mobilePhone: z
          .string()
          .nullable()
          .meta({ description: 'Mobile phone number.<br  /> Max length: 20' })
          .exactOptional(),
        phone: z
          .string()
          .nullable()
          .meta({ description: 'Phone number.<br  /> Max length: 20' })
          .exactOptional(),
        postalCode: z
          .string()
          .nullable()
          .meta({ description: 'Postal code.<br  /> Max length: 10' })
          .exactOptional(),
        state: z
          .string()
          .nullable()
          .meta({ description: 'State or province.<br  /> Max length: 2' })
          .exactOptional(),
      })
      .meta({
        description:
          "Add or update employee's home address, personal phone numbers, and personal email.",
      })
      .exactOptional(),
    isHighlyCompensated: z
      .boolean()
      .meta({
        description: 'Indicates if employee meets the highly compensated employee criteria.',
      })
      .exactOptional(),
    isSmoker: z
      .boolean()
      .meta({ description: 'Indicates if employee is a smoker.' })
      .exactOptional(),
    lastName: z
      .string()
      .nullable()
      .meta({ description: 'Employee last name. <br  />Max length: 40' })
      .exactOptional(),
    localTax: z
      .array(
        z
          .strictObject({
            exemptions: z
              .number()
              .nullable()
              .meta({ description: 'Local tax exemptions value.<br  />Decimal (12,2)' })
              .exactOptional(),
            exemptions2: z
              .number()
              .nullable()
              .meta({ description: 'Local tax exemptions 2 value.<br  />Decimal (12,2)' })
              .exactOptional(),
            filingStatus: z
              .string()
              .nullable()
              .meta({
                description:
                  'Employee local tax filing status. Must match specific local tax setup. <br  /> Max length: 50',
              })
              .exactOptional(),
            residentPSD: z
              .string()
              .nullable()
              .meta({
                description:
                  'Resident PSD (political subdivision code) applicable in PA. Must match Company setup.<br  /> Max length: 9',
              })
              .exactOptional(),
            taxCode: z
              .string()
              .nullable()
              .meta({ description: 'Local tax code.<br  />Max length: 50' })
              .exactOptional(),
            workPSD: z
              .string()
              .nullable()
              .meta({
                description: 'Work location PSD. Must match Company setup. <br  /> Max length: 9',
              })
              .exactOptional(),
          })
          .meta({ description: 'The Local Tax model' }),
      )
      .max(5)
      .meta({
        description:
          'Add, update, or delete local tax code, filing status, and exemptions including  PA-PSD taxes.',
      })
      .exactOptional(),
    mainDirectDeposit: z
      .strictObject({
        accountNumber: z
          .string()
          .nullable()
          .meta({
            description:
              'Account number, entered without special characters and spaces. <br  />Max length: 17',
          })
          .exactOptional(),
        accountType: z
          .string()
          .nullable()
          .meta({
            description:
              'Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br   />Max length: 1',
          })
          .exactOptional(),
        blockSpecial: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Indicates if direct deposit should be blocked when special check types such as Bonus are processed.<br />',
          })
          .exactOptional(),
        isSkipPreNote: z
          .boolean()
          .nullable()
          .meta({ description: 'Indicates if account will not pre-note.' })
          .exactOptional(),
        nameOnAccount: z
          .string()
          .nullable()
          .meta({
            description:
              "Name on the bank account. Defaults to employee's name. <br  />Max length: 30<br />",
          })
          .exactOptional(),
        preNoteDate: z
          .string()
          .nullable()
          .meta({
            description:
              'Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
          })
          .exactOptional(),
        routingNumber: z
          .string()
          .nullable()
          .meta({
            description:
              'ABA Transit Routing Number, entered without dashes or spaces. <br  />Max length: 9',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Add the main direct deposit account. After deposits are made to any additional direct deposit accounts, the remaining net check is deposited in the main direct deposit account. IMPORTANT: A direct deposit update will remove ALL existing main and additional direct deposit information in WebPay and replace with what is provided on the request. GET API will not return direct deposit data.',
      })
      .exactOptional(),
    maritalStatus: z
      .string()
      .nullable()
      .meta({
        description:
          'Employee marital status. Common values *D (Divorced), M (Married), S (Single), W (Widowed)*. <br  />Max length: 10',
      })
      .exactOptional(),
    middleName: z
      .string()
      .nullable()
      .meta({ description: 'Employee middle name.<br  /> Max length: 20' })
      .exactOptional(),
    nonPrimaryStateTax: z
      .strictObject({
        amount: z
          .number()
          .nullable()
          .meta({ description: 'State tax code.<br  /> Max length: 50' })
          .exactOptional(),
        deductionsAmount: z
          .number()
          .meta({
            description:
              'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
          })
          .exactOptional(),
        dependentsAmount: z
          .number()
          .meta({
            description:
              'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
          })
          .exactOptional(),
        exemptions: z
          .number()
          .nullable()
          .meta({ description: 'State tax exemptions value.<br  />Decimal (12,2)' })
          .exactOptional(),
        exemptions2: z
          .number()
          .nullable()
          .meta({ description: 'State tax exemptions 2 value.<br  />Decimal (12,2)' })
          .exactOptional(),
        filingStatus: z
          .string()
          .nullable()
          .meta({
            description:
              'Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
          })
          .exactOptional(),
        higherRate: z
          .boolean()
          .meta({
            description:
              'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
          })
          .exactOptional(),
        otherIncomeAmount: z
          .number()
          .meta({
            description:
              'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
          })
          .exactOptional(),
        percentage: z
          .number()
          .nullable()
          .meta({ description: 'State Tax percentage. <br  />Decimal (12,2)' })
          .exactOptional(),
        reciprocityCode: z
          .string()
          .nullable()
          .meta({ description: 'Non-primary state tax reciprocity code.<br  /> Max length: 50' })
          .exactOptional(),
        specialCheckCalc: z
          .string()
          .nullable()
          .meta({
            description:
              'Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br  />Max length: 10',
          })
          .exactOptional(),
        taxCalculationCode: z
          .string()
          .nullable()
          .meta({
            description:
              'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
          })
          .exactOptional(),
        taxCode: z
          .string()
          .nullable()
          .meta({ description: 'State tax code.<br  /> Max length: 50' })
          .exactOptional(),
        w4FormYear: z
          .int()
          .meta({ description: 'The state W4 form year <br  />Integer' })
          .exactOptional(),
      })
      .meta({
        description:
          'Add or update non-primary state tax code, amount type (taxCalculationCode), amount or percentage, filing status, exemptions, supplemental check (specialCheckCalc), and reciprocity code information.',
      })
      .exactOptional(),
    ownerPercent: z
      .number()
      .nullable()
      .meta({
        description:
          "Percentage of employee's ownership in the company, entered as a whole number. <br  /> Decimal (12,2)",
      })
      .exactOptional(),
    preferredName: z
      .string()
      .nullable()
      .meta({ description: 'Employee preferred display name.<br  /> Max length: 20' })
      .exactOptional(),
    primaryPayRate: z
      .strictObject({
        annualSalary: z
          .number()
          .nullable()
          .meta({ description: 'Employee annual salary.<br />Decimal (12,6)' })
          .exactOptional(),
        baseRate: z
          .number()
          .nullable()
          .meta({
            description: 'Employee base rate, used for Hourly employees. <br  />Decimal (12,6)',
          })
          .exactOptional(),
        beginCheckDate: z
          .string()
          .nullable()
          .meta({
            description:
              'The date of the first check on which the new pay rate will appear. This value is only applicable when updating an existing employee. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
          })
          .exactOptional(),
        changeReason: z
          .string()
          .nullable()
          .meta({ description: 'Pay rate change reason.<br  /> Max length: 30' })
          .exactOptional(),
        defaultHours: z
          .number()
          .nullable()
          .meta({
            description:
              'Employee default hours consistently worked. If autoPayType is set to D, employee will be paid hourly base rate for the defaultHours. <br  />Decimal (12,2)',
          })
          .exactOptional(),
        effectiveDate: z
          .string()
          .nullable()
          .meta({
            description:
              "The date the employee's pay rate takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.",
          })
          .exactOptional(),
        isAutoPay: z
          .boolean()
          .nullable()
          .meta({
            description:
              'If set to *True*, employee will be paid automatically using deafultHours.',
          })
          .exactOptional(),
        payFrequency: z
          .string()
          .nullable()
          .meta({
            description:
              'Employee current pay frequency. Common values are *A (Annual), B (Bi-Weekly), D (Daily), M (Monthly), S (Semi-Monthly), Q (Quarterly), W (Weekly)*. <br  />Max length: 5',
          })
          .exactOptional(),
        payGrade: z
          .string()
          .nullable()
          .meta({
            description: 'Employee pay grade. Must match Company setup. <br  /> Max length: 10',
          })
          .exactOptional(),
        payRateNote: z
          .string()
          .nullable()
          .meta({ description: 'Pay rate notes regarding employee.<br  /> Max length: 250' })
          .exactOptional(),
        payType: z
          .string()
          .nullable()
          .meta({
            description:
              'Employee pay type (rate code). Valid values are *Hourly* or *Salary*. <br  />Max length: 10',
          })
          .exactOptional(),
        ratePer: z
          .string()
          .nullable()
          .meta({
            description:
              'Employee base rate frequency used with payType Hourly. Common values are *Hour, Week*. Default is Hour. <br  />Max length: 10',
          })
          .exactOptional(),
        salary: z
          .number()
          .nullable()
          .meta({
            description:
              'Employee gross salary per pay period used with payType Salary.<br  />Decimal (12,6)',
          })
          .exactOptional(),
      })
      .meta({
        description: 'Add or update hourly or salary pay rate, effective date, and pay frequency.',
      })
      .exactOptional(),
    primaryStateTax: z
      .strictObject({
        amount: z
          .number()
          .nullable()
          .meta({ description: 'State tax code.<br  /> Max length: 50' })
          .exactOptional(),
        deductionsAmount: z
          .number()
          .meta({
            description:
              'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
          })
          .exactOptional(),
        dependentsAmount: z
          .number()
          .meta({
            description:
              'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
          })
          .exactOptional(),
        exemptions: z
          .number()
          .nullable()
          .meta({ description: 'State tax exemptions value.<br  />Decimal (12,2)' })
          .exactOptional(),
        exemptions2: z
          .number()
          .nullable()
          .meta({ description: 'State tax exemptions 2 value.<br  />Decimal (12,2)' })
          .exactOptional(),
        filingStatus: z
          .string()
          .nullable()
          .meta({
            description:
              'Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
          })
          .exactOptional(),
        higherRate: z
          .boolean()
          .meta({
            description:
              'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
          })
          .exactOptional(),
        otherIncomeAmount: z
          .number()
          .meta({
            description:
              'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
          })
          .exactOptional(),
        percentage: z
          .number()
          .nullable()
          .meta({ description: 'State Tax percentage. <br  />Decimal (12,2)' })
          .exactOptional(),
        specialCheckCalc: z
          .string()
          .nullable()
          .meta({
            description:
              'Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br  />Max length: 10',
          })
          .exactOptional(),
        taxCalculationCode: z
          .string()
          .nullable()
          .meta({
            description:
              'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
          })
          .exactOptional(),
        taxCode: z
          .string()
          .nullable()
          .meta({ description: 'State tax code.<br  /> Max length: 50' })
          .exactOptional(),
        w4FormYear: z
          .int()
          .meta({ description: 'The state W4 form year <br  />Integer' })
          .exactOptional(),
      })
      .meta({
        description:
          'Add or update primary state tax code, amount type (taxCalculationCode), amount or percentage, filing status, exemptions, and supplemental check (specialCheckCalc) information. Only one primary state is allowed. Sending an updated primary state will replace the current primary state.',
      })
      .exactOptional(),
    priorLastName: z
      .string()
      .nullable()
      .meta({ description: 'Prior last name if applicable.<br  />Max length: 40' })
      .exactOptional(),
    salutation: z
      .string()
      .nullable()
      .meta({ description: 'Employee preferred salutation. <br  />Max length: 10' })
      .exactOptional(),
    ssn: z
      .string()
      .nullable()
      .meta({
        description:
          'Employee social security number. Leave it blank if valid social security number not available. <br  />Max length: 11',
      })
      .exactOptional(),
    status: z
      .strictObject({
        adjustedSeniorityDate: z
          .string()
          .nullable()
          .meta({
            description:
              'Adjusted seniority date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
          })
          .exactOptional(),
        changeReason: z
          .string()
          .nullable()
          .meta({
            description:
              'Employee status change reason. Must match Company setup.<br  /> Max length: 15',
          })
          .exactOptional(),
        effectiveDate: z
          .string()
          .nullable()
          .meta({ description: 'Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.' })
          .exactOptional(),
        employeeStatus: z
          .string()
          .nullable()
          .meta({
            description:
              'Employee current work status. Common values are *A* (Active), *L* (Leave of Absence), *T* (Terminated). <br  />Max length: 20',
          })
          .exactOptional(),
        hireDate: z
          .string()
          .nullable()
          .meta({
            description:
              'Employee hired date. Updates to hire date are not allowed and will be ignored. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
          })
          .exactOptional(),
        isEligibleForRehire: z
          .boolean()
          .nullable()
          .meta({ description: 'Indicates if employee eligible for rehire.' })
          .exactOptional(),
        reHireDate: z
          .string()
          .nullable()
          .meta({
            description:
              'Rehire date if employee is rehired.  Updates to re-hire date are not allowed and will be ignored. Common formats are *MM-DD-CCYY, CCYY-MM-DD*.',
          })
          .exactOptional(),
        statusType: z
          .string()
          .nullable()
          .meta({
            description:
              'The Status Type associated with the Employee Status code. Each Employee Status  code for a company is assigned to one of the Status Type values of  A (Active), L (Leave of Absence), T (Terminated).',
          })
          .exactOptional(),
        terminationDate: z
          .string()
          .nullable()
          .meta({
            description:
              'Employee termination date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Add or update employee status, change reason, effective date, and adjusted seniority date. Note that companies that are still in Implementation cannot hire future employees.',
      })
      .exactOptional(),
    suffix: z
      .string()
      .nullable()
      .meta({
        description: 'Employee name suffix. Common values are *Jr, Sr, II*.<br  />Max length: 30',
      })
      .exactOptional(),
    taxSetup: z
      .strictObject({
        fitwExemptNotes: z
          .string()
          .nullable()
          .meta({ description: 'Notes for FITW exemption.<br  /> Max length: 250' })
          .exactOptional(),
        fitwExemptReason: z
          .string()
          .nullable()
          .meta({
            description:
              'Reason code for FITW exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
          })
          .exactOptional(),
        futaExemptNotes: z
          .string()
          .nullable()
          .meta({ description: 'Notes for FUTA exemption.<br  /> Max length: 250' })
          .exactOptional(),
        futaExemptReason: z
          .string()
          .nullable()
          .meta({
            description:
              'Reason code for FUTA exemption. Common values are *501* (5019c)(3) Organization), *IC* (Independent Contractor).<br  /> Max length: 30',
          })
          .exactOptional(),
        isEmployee943: z
          .boolean()
          .meta({ description: 'Indicates if employee in agriculture or farming.' })
          .exactOptional(),
        isPension: z
          .boolean()
          .meta({ description: 'Indicates if employee is eligible for pension.' })
          .exactOptional(),
        isStatutory: z
          .boolean()
          .meta({ description: 'Indicates if employee is statutory.' })
          .exactOptional(),
        medExemptNotes: z
          .string()
          .nullable()
          .meta({ description: 'Notes for Medicare exemption.<br  /> Max length: 250' })
          .exactOptional(),
        medExemptReason: z
          .string()
          .nullable()
          .meta({
            description:
              'Reason code for Medicare exemption. Common values are *501* (5019c)(3) Organization), *IC* (Independent Contractor).<br  /> Max length: 30',
          })
          .exactOptional(),
        sitwExemptNotes: z
          .string()
          .nullable()
          .meta({ description: 'Notes for SITW exemption.<br  /> Max length: 250' })
          .exactOptional(),
        sitwExemptReason: z
          .string()
          .nullable()
          .meta({
            description:
              'Reason code for SITW exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
          })
          .exactOptional(),
        ssExemptNotes: z
          .string()
          .nullable()
          .meta({ description: 'Notes for Social Security exemption.<br  /> Max length: 250' })
          .exactOptional(),
        ssExemptReason: z
          .string()
          .nullable()
          .meta({
            description:
              'Reason code for Social Security exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
          })
          .exactOptional(),
        suiExemptNotes: z
          .string()
          .nullable()
          .meta({ description: 'Notes for SUI exemption.<br  /> Max length: 250' })
          .exactOptional(),
        suiExemptReason: z
          .string()
          .nullable()
          .meta({
            description:
              'Reason code for SUI exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
          })
          .exactOptional(),
        suiState: z
          .string()
          .nullable()
          .meta({
            description: 'Employee SUI (State Unemployment Insurance) state. <br  />Max length: 2',
          })
          .exactOptional(),
        taxDistributionCode1099R: z
          .string()
          .nullable()
          .meta({
            description:
              'Employee 1099R distribution code. Common values are *7* (Normal Distribution), *F* (Charitable Gift Annuity). <br  />Max length: 1',
          })
          .exactOptional(),
        taxForm: z
          .string()
          .nullable()
          .meta({
            description:
              'Employee tax form for reporting income. Valid values are *W2, 1099M, 1099R*. Default is W2. <br  />Max length: 15',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Add tax form, 1099 exempt reasons and notes, and 943 agricultural employee information. Once the employee receives wages, this information cannot be updated. Add or update SUI tax state, retirement plan, and statutory information.',
      })
      .exactOptional(),
    veteranDescription: z
      .string()
      .nullable()
      .meta({ description: 'Indicates if employee is a veteran.' })
      .exactOptional(),
    webTime: z
      .strictObject({
        badgeNumber: z
          .string()
          .nullable()
          .meta({
            description:
              'Badge number usually issued for time and attendance system use. <br  />Max length: 50',
          })
          .exactOptional(),
        chargeRate: z
          .number()
          .nullable()
          .meta({
            description:
              'Rate to be charged to third party for time worked by the employee. It is most commonly referenced in the Cost Center Charge, Cost Center Charge vs. Cost Reports, and the Customer Invoice time and attendance reports. <br  />Decimal (12,2)',
          })
          .exactOptional(),
        isTimeLaborEnabled: z
          .boolean()
          .nullable()
          .meta({
            description: 'If set to true, changes to employee data will be reflected in Web Time.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Add or update Web Time badge number and charge rate and synchronize Web Pay and Web Time employee data.',
      })
      .exactOptional(),
    workAddress: z
      .strictObject({
        address1: z
          .string()
          .nullable()
          .meta({ description: '1st address line.<br  /> Max length: 40' })
          .exactOptional(),
        address2: z
          .string()
          .nullable()
          .meta({ description: '2nd address line. <br  /> Max length: 40' })
          .exactOptional(),
        city: z
          .string()
          .nullable()
          .meta({ description: 'City.<br  /> Max length: 40' })
          .exactOptional(),
        country: z
          .string()
          .nullable()
          .meta({ description: 'Country.<br  /> Max length: 30' })
          .exactOptional(),
        county: z
          .string()
          .nullable()
          .meta({ description: 'County.<br  /> Max length: 30' })
          .exactOptional(),
        emailAddress: z
          .string()
          .nullable()
          .meta({ description: 'Email. <br  />Max length: 50' })
          .exactOptional(),
        location: z
          .string()
          .nullable()
          .meta({ description: 'Work Location name. <br />Max length: 50' })
          .exactOptional(),
        mailStop: z
          .string()
          .nullable()
          .meta({ description: 'Employee mail stop.<br  /> Max length: 10' })
          .exactOptional(),
        mobilePhone: z
          .string()
          .nullable()
          .meta({ description: 'Mobile phone number.<br  /> Max length: 20' })
          .exactOptional(),
        pager: z
          .string()
          .nullable()
          .meta({ description: 'Employee pager number.<br  /> Max length: 20' })
          .exactOptional(),
        phone: z
          .string()
          .nullable()
          .meta({ description: 'Phone number.<br  /> Max length: 20' })
          .exactOptional(),
        phoneExtension: z
          .string()
          .nullable()
          .meta({ description: 'Phone number extension.<br  /> Max length: 10' })
          .exactOptional(),
        postalCode: z
          .string()
          .nullable()
          .meta({ description: 'Postal code.<br  /> Max length: 10' })
          .exactOptional(),
        state: z
          .string()
          .nullable()
          .meta({ description: 'State or province.<br  /> Max length: 2' })
          .exactOptional(),
      })
      .meta({
        description:
          "Add or update employee's work address, phone numbers, and email. Work Location drop down field is not included.",
      })
      .exactOptional(),
    workEligibility: z
      .strictObject({
        alienOrAdmissionDocumentNumber: z
          .string()
          .nullable()
          .meta({
            description:
              "Employee USCIS or Admission Number. <br  /> Must be 7-10 characters and may begin with an 'A'",
          })
          .exactOptional(),
        attestedDate: z
          .string()
          .nullable()
          .meta({
            description:
              'The date the I-9 Verification form was attested by Employer or Authorized representative. Common formats are *MM-DD-CCYY, CCYY-MM-DD*.',
          })
          .exactOptional(),
        countryOfIssuance: z
          .string()
          .nullable()
          .meta({
            description:
              'If Foreign Passport number is provided, provide its country of issuance. Must match Paylocity setup.<br  /> Max length: 30',
          })
          .exactOptional(),
        foreignPassportNumber: z
          .string()
          .nullable()
          .meta({ description: 'Foreign Passport Number.<br  /> Max length: 50' })
          .exactOptional(),
        i94AdmissionNumber: z
          .string()
          .nullable()
          .meta({ description: 'Form I-94 admission number.<br  /> Must be 11 numeric characters' })
          .exactOptional(),
        i9DateVerified: z
          .string()
          .nullable()
          .meta({ description: 'Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.' })
          .exactOptional(),
        i9Notes: z
          .string()
          .nullable()
          .meta({ description: "Notes regarding employee's i9.<br  /> Max length: 4000" })
          .exactOptional(),
        isI9Verified: z
          .boolean()
          .nullable()
          .meta({ description: 'Indicates if employee I9 is verified.' })
          .exactOptional(),
        isSsnVerified: z
          .boolean()
          .nullable()
          .meta({ description: 'Indicates if employee SSN is verified.' })
          .exactOptional(),
        ssnDateVerified: z
          .string()
          .nullable()
          .meta({
            description:
              'The date of employer verification of employee SSN. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
          })
          .exactOptional(),
        ssnNotes: z
          .string()
          .nullable()
          .meta({ description: "Notes regarding employee's SSN.<br  /> Max length: 4000" })
          .exactOptional(),
        visaType: z
          .string()
          .nullable()
          .meta({
            description:
              'Employee Visa type. Must match one of the system coded values.<br  /> Max length: 100',
          })
          .exactOptional(),
        workAuthorization: z
          .string()
          .nullable()
          .meta({
            description:
              'Employee work authorization. Must match one of the system coded values.<br  /> Max length: 100',
          })
          .exactOptional(),
        workUntil: z
          .string()
          .nullable()
          .meta({
            description:
              'End date of employee work eligibility.  Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Add or update I-9 work authorization information.' })
      .exactOptional(),
  })
  .meta({ description: 'The employee model' })

export type Employee = z.infer<typeof EmployeeSchema>

export const EmployeeIdResponseSchema = z
  .object({ employeeId: z.string().meta({ description: 'The EmployeeId' }).exactOptional() })
  .meta({ description: 'The EmployeeId Response Model' })

export type EmployeeIdResponse = z.infer<typeof EmployeeIdResponseSchema>

export const EmployeeInfoSchema = z
  .strictObject({
    employeeId: z
      .string()
      .nullable()
      .meta({ description: 'Employee Id.<br  /> Max length: 10' })
      .exactOptional(),
    statusCode: z
      .string()
      .nullable()
      .meta({
        description:
          'Employee current work status. Common values are *A* (Active), *L* (Leave of Absence), *T* (Terminated). <br  />Max length: 20',
      })
      .exactOptional(),
    statusTypeCode: z
      .string()
      .nullable()
      .meta({ description: 'Employee current work status type. <br  />Max length: 10' })
      .exactOptional(),
  })
  .meta({ description: 'The employee info model' })

export type EmployeeInfo = z.infer<typeof EmployeeInfoSchema>

export const ErrorSchema = z
  .object({
    field: z
      .string()
      .meta({
        description:
          'The name of the field, or property in the request message that contains an error.',
      })
      .exactOptional(),
    message: z.string().meta({ description: 'The error message.' }).exactOptional(),
    options: z
      .array(
        z
          .object({
            code: z
              .string()
              .meta({ description: 'The code associated with this option.' })
              .exactOptional(),
            description: z
              .string()
              .meta({ description: 'The description of the option.' })
              .exactOptional(),
          })
          .meta({ description: 'The error option model' }),
      )
      .meta({
        description:
          'A list of options associated with this error. These options may indicate valid values for the field, or property that contains an error.',
      })
      .exactOptional(),
    path: z
      .string()
      .meta({
        description:
          'The JSON path of the field, or property, that contains an error in the request message.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The error model' })

export type Error = z.infer<typeof ErrorSchema>

export const LocalTaxSchema = z
  .strictObject({
    exemptions: z
      .number()
      .nullable()
      .meta({ description: 'Local tax exemptions value.<br  />Decimal (12,2)' })
      .exactOptional(),
    exemptions2: z
      .number()
      .nullable()
      .meta({ description: 'Local tax exemptions 2 value.<br  />Decimal (12,2)' })
      .exactOptional(),
    filingStatus: z
      .string()
      .nullable()
      .meta({
        description:
          'Employee local tax filing status. Must match specific local tax setup. <br  /> Max length: 50',
      })
      .exactOptional(),
    residentPSD: z
      .string()
      .nullable()
      .meta({
        description:
          'Resident PSD (political subdivision code) applicable in PA. Must match Company setup.<br  /> Max length: 9',
      })
      .exactOptional(),
    taxCode: z
      .string()
      .nullable()
      .meta({ description: 'Local tax code.<br  />Max length: 50' })
      .exactOptional(),
    workPSD: z
      .string()
      .nullable()
      .meta({ description: 'Work location PSD. Must match Company setup. <br  /> Max length: 9' })
      .exactOptional(),
  })
  .meta({ description: 'The Local Tax model' })

export type LocalTax = z.infer<typeof LocalTaxSchema>

export const NonPrimaryStateTaxSchema = z
  .strictObject({
    amount: z
      .number()
      .nullable()
      .meta({ description: 'State tax code.<br  /> Max length: 50' })
      .exactOptional(),
    deductionsAmount: z
      .number()
      .meta({
        description:
          'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
      })
      .exactOptional(),
    dependentsAmount: z
      .number()
      .meta({
        description:
          'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
      })
      .exactOptional(),
    exemptions: z
      .number()
      .nullable()
      .meta({ description: 'State tax exemptions value.<br  />Decimal (12,2)' })
      .exactOptional(),
    exemptions2: z
      .number()
      .nullable()
      .meta({ description: 'State tax exemptions 2 value.<br  />Decimal (12,2)' })
      .exactOptional(),
    filingStatus: z
      .string()
      .nullable()
      .meta({
        description:
          'Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
      })
      .exactOptional(),
    higherRate: z
      .boolean()
      .meta({
        description:
          'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
      })
      .exactOptional(),
    otherIncomeAmount: z
      .number()
      .meta({
        description:
          'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
      })
      .exactOptional(),
    percentage: z
      .number()
      .nullable()
      .meta({ description: 'State Tax percentage. <br  />Decimal (12,2)' })
      .exactOptional(),
    reciprocityCode: z
      .string()
      .nullable()
      .meta({ description: 'Non-primary state tax reciprocity code.<br  /> Max length: 50' })
      .exactOptional(),
    specialCheckCalc: z
      .string()
      .nullable()
      .meta({
        description:
          'Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br  />Max length: 10',
      })
      .exactOptional(),
    taxCalculationCode: z
      .string()
      .nullable()
      .meta({
        description:
          'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
      })
      .exactOptional(),
    taxCode: z
      .string()
      .nullable()
      .meta({ description: 'State tax code.<br  /> Max length: 50' })
      .exactOptional(),
    w4FormYear: z
      .int()
      .meta({ description: 'The state W4 form year <br  />Integer' })
      .exactOptional(),
  })
  .meta({ description: 'The Non-Primary State Tax model' })

export type NonPrimaryStateTax = z.infer<typeof NonPrimaryStateTaxSchema>

export const PayStatementDetailsSchema = z
  .strictObject({
    amount: z.number().nullable().meta({ description: '.<br />' }).exactOptional(),
    checkDate: z.string().nullable().meta({ description: '.<br />' }).exactOptional(),
    det: z.string().nullable().meta({ description: '.<br />' }).exactOptional(),
    detCode: z.string().nullable().meta({ description: '.<br />' }).exactOptional(),
    detType: z.string().nullable().meta({ description: '.<br />' }).exactOptional(),
    eligibleCompensation: z.number().nullable().meta({ description: '.<br />' }).exactOptional(),
    hours: z.number().nullable().meta({ description: '.<br />' }).exactOptional(),
    rate: z.number().nullable().meta({ description: '.<br />' }).exactOptional(),
    transactionNumber: z.int().meta({ description: '<br />' }).exactOptional(),
    transactionType: z.string().nullable().meta({ description: '.<br />' }).exactOptional(),
    year: z.int().meta({ description: '.<br />' }).exactOptional(),
  })
  .meta({ description: 'The pay statement details model' })

export type PayStatementDetails = z.infer<typeof PayStatementDetailsSchema>

export const PayStatementSummarySchema = z
  .strictObject({
    autoPay: z.boolean().meta({ description: '.<br />' }).exactOptional(),
    beginDate: z.string().nullable().meta({ description: '.<br />' }).exactOptional(),
    checkDate: z.string().nullable().meta({ description: '.<br />' }).exactOptional(),
    checkNumber: z.int().meta({ description: '.<br />' }).exactOptional(),
    directDepositAmount: z.number().nullable().meta({ description: '.<br />' }).exactOptional(),
    endDate: z.string().nullable().meta({ description: '.<br />' }).exactOptional(),
    grossPay: z.number().nullable().meta({ description: '.<br />' }).exactOptional(),
    hours: z.number().nullable().meta({ description: '.<br />' }).exactOptional(),
    netCheck: z.number().nullable().meta({ description: '.<br />' }).exactOptional(),
    netPay: z.number().nullable().meta({ description: '.<br />' }).exactOptional(),
    overtimeDollars: z.number().nullable().meta({ description: '.<br />' }).exactOptional(),
    overtimeHours: z.number().nullable().meta({ description: '.<br />' }).exactOptional(),
    process: z.int().meta({ description: '.<br />' }).exactOptional(),
    regularDollars: z.number().nullable().meta({ description: '.<br />' }).exactOptional(),
    regularHours: z.number().nullable().meta({ description: '.<br />' }).exactOptional(),
    transactionNumber: z.int().meta({ description: '<br />' }).exactOptional(),
    voucherNumber: z.int().meta({ description: '.<br />' }).exactOptional(),
    workersCompCode: z.string().nullable().meta({ description: '.<br />' }).exactOptional(),
    year: z.int().meta({ description: '.<br />' }).exactOptional(),
  })
  .meta({ description: 'The pay statement summary model' })

export type PayStatementSummary = z.infer<typeof PayStatementSummarySchema>

export const SensitiveDataSchema = z
  .strictObject({
    disability: z
      .strictObject({
        disability: z
          .string()
          .nullable()
          .meta({
            description:
              "Description of employee's disability or accommodation.<br  />Max length: 50",
          })
          .exactOptional(),
        disabilityClassifications: z
          .array(
            z
              .object({
                classification: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Indicates the type of disability. This field is only allowed if hasDisability is set to 1=Yes. Values include:<br  /><br  />Auditory<br  />Cognitive, learning, and neurological<br  />Physical<br  />Speech<br  />Vision<br  />Prefer not to say<br  /><br  />Valid values can be obtained from Company Codes endpoint, codeResource = disabilityClassification',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The disabilty classifications model' }),
          )
          .meta({ description: "Add or update employee's disability classifications" })
          .exactOptional(),
        hasDisability: z
          .string()
          .nullable()
          .meta({
            description:
              'Indicates if the employee has a disability. Values include:<br  /><br  />0 = No<br  />1 = Yes<br  />2 = Prefer not to say',
          })
          .exactOptional(),
      })
      .meta({ description: 'Add or update disability data.' })
      .exactOptional(),
    ethnicity: z
      .strictObject({
        ethnicRacialIdentities: z
          .array(
            z
              .object({
                description: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      "Employee's preferred or chosen ethnicity or race.<br  />Max length: 40.",
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The ethnic racial identity model' }),
          )
          .meta({ description: 'Add or update Ethnic Racial Identity' })
          .exactOptional(),
        ethnicity: z
          .string()
          .nullable()
          .meta({
            description:
              "Employee's legal ethnicity or race.<br  />A = Asian<br  />B = Black<br  />H = Hispanic<br  />I = American Indian<br  />N = Native Hawaiian or Pacific Islander<br  />T = Two or More Races<br  />W = White<br  /><br  />Valid values can be obtained from Company Codes endpoint, codeResource = ethnicity",
          })
          .exactOptional(),
      })
      .meta({ description: 'Add or update ethnicity data.' })
      .exactOptional(),
    gender: z
      .strictObject({
        displayPronouns: z
          .boolean()
          .nullable()
          .meta({
            description:
              "Specifies whether employee's preferred pronouns will be displayed to co-workers in Community, Directory, etc. Values include:<br  /><br  />0 = No<br  />1 = Yes",
          })
          .exactOptional(),
        genderIdentityDescription: z
          .string()
          .nullable()
          .meta({
            description:
              "Employee's preferred or chosen gender identification.<br  />Max length: 40",
          })
          .exactOptional(),
        identifyAsLegalGender: z
          .string()
          .nullable()
          .meta({
            description:
              "Employee's self-identification of legal gender. Numerical values include:<br  /><br  />0 = No<br  />1 = Yes<br  />2 = Prefer not to say",
          })
          .exactOptional(),
        legalGender: z
          .string()
          .nullable()
          .meta({
            description:
              "Employee's legal gender. Values include:<br  /><br  />M = Male<br  />F = Female<br  /><br  />Valid values can be obtained from Company Codes endpoint, codeResource = legalGender",
          })
          .exactOptional(),
        pronouns: z
          .string()
          .nullable()
          .meta({
            description:
              "Employee's preferred or chosen pronouns. Values include:<br  /><br  />He / Him / His<br  />She / Her / Hers<br  />They / Them / Theirs<br  />Prefer not to say<br  /><br  />Valid values can be obtained from Company Codes endpoint, codeResource = preferredPronouns",
          })
          .exactOptional(),
        sexualOrientation: z
          .string()
          .nullable()
          .meta({
            description:
              "Employee's self-identification of sexual orientation. Values may include values below. Additionally, any custom value may be provided.<br  /><br  />Asexual<br  />Gay / Lesbian<br  />Heterosexual / Straight<br  />Pansexual<br  />Queer<br  />Bisexual<br  />Prefer not to say",
          })
          .exactOptional(),
      })
      .meta({ description: 'Add or update gender data.' })
      .exactOptional(),
    veteran: z
      .strictObject({
        isVeteran: z
          .string()
          .nullable()
          .meta({
            description:
              'Indicates if the employee is a veteran.  Values include:<br  /><br  />0 = No<br  />1 = Yes<br  />2 = Prefer not to say',
          })
          .exactOptional(),
        veteran: z
          .string()
          .nullable()
          .meta({ description: "Employee's Veteran Notes<br  />Max length: 50" })
          .exactOptional(),
      })
      .meta({ description: 'Add or update veteran data.' })
      .exactOptional(),
  })
  .meta({ description: 'The sensitive data model' })

export type SensitiveData = z.infer<typeof SensitiveDataSchema>

export const StagedEmployeeSchema = z
  .strictObject({
    additionalDirectDeposit: z
      .array(
        z
          .strictObject({
            accountNumber: z
              .string()
              .nullable()
              .meta({
                description:
                  'Account number, entered without special characters and spaces. <br  />Max length: 17<br />',
              })
              .exactOptional(),
            accountType: z
              .string()
              .nullable()
              .meta({
                description:
                  'Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br   />Max length: 1<br />',
              })
              .exactOptional(),
            amount: z
              .number()
              .nullable()
              .meta({
                description:
                  'Amount value to be deposited to the account.<br  />Decimal (12,2)<br />',
              })
              .exactOptional(),
            amountType: z
              .string()
              .nullable()
              .meta({
                description:
                  'Amount type to indicate the context of the amount. Common values are *F* (FLAT), *F-* (Net Minus), *P* (Percent). <br  /> Max length: 5<br />',
              })
              .exactOptional(),
            isSkipPreNote: z
              .boolean()
              .nullable()
              .meta({ description: 'Indicates if account will not pre-note.<br />' })
              .exactOptional(),
            preNoteDate: z
              .string()
              .nullable()
              .meta({
                description:
                  'Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
              })
              .exactOptional(),
            routingNumber: z
              .string()
              .nullable()
              .meta({
                description:
                  'ABA Transit Routing Number, entered without dashes or spaces. <br  />Max length: 9<br />',
              })
              .exactOptional(),
          })
          .meta({ description: 'The additional direct deposit model' }),
      )
      .max(4)
      .meta({
        description:
          'Add up to 19 direct deposit accounts in addition to the main direct deposit account. IMPORTANT: A direct deposit update will remove ALL existing main and additional direct deposit information in WebPay and replace with information provided on the request. GET API will not return direct deposit data.',
      })
      .exactOptional(),
    benefitSetup: z
      .array(
        z
          .strictObject({
            benefitClass: z
              .string()
              .nullable()
              .meta({
                description:
                  'Benefit Class code. Values are configured in Web Pay Company > Setup > Benefits > Classes.<br  />Max length: 30',
              })
              .exactOptional(),
            benefitClassEffectiveDate: z
              .string()
              .nullable()
              .meta({
                description:
                  'Date when Benefit Class takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
              })
              .exactOptional(),
            benefitSalary: z
              .number()
              .nullable()
              .meta({ description: 'Salary used to configure benefits.<br  />Decimal(12,2)' })
              .exactOptional(),
            benefitSalaryEffectiveDate: z
              .string()
              .nullable()
              .meta({
                description:
                  'Date when Benefit Salary takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
              })
              .exactOptional(),
            doNotApplyAdministrativePeriod: z
              .boolean()
              .nullable()
              .meta({
                description:
                  'Applicable only for ACA Enhanced clients and Benefit Classes with ACA Employment Type of Full Time.',
              })
              .exactOptional(),
            isMeasureAcaEligibility: z
              .boolean()
              .nullable()
              .meta({
                description:
                  'Only valid for ACA Enhanced clients and Benefit Classes that are ACA Employment Type of Full Time.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The benefit setup model' }),
      )
      .max(1)
      .meta({
        description:
          'Add setup values used for employee benefits integration, insurance plan settings, and ACA reporting.',
      })
      .exactOptional(),
    birthDate: z
      .string()
      .nullable()
      .meta({
        description: 'Employee birthdate. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
      })
      .exactOptional(),
    customBooleanFields: z
      .array(
        z
          .strictObject({
            category: z
              .literal('PayrollAndHR')
              .meta({
                description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
              }),
            label: z
              .string()
              .nullable()
              .meta({
                description:
                  'The custom field label whose value is to be added/updated. Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
              }),
            value: z.boolean().nullable().meta({ description: 'The custom boolean field value.' }),
          })
          .meta({ description: '' }),
      )
      .max(8)
      .meta({ description: 'Up to 8 custom fields of boolean (checkbox) type value.' })
      .exactOptional(),
    customDateFields: z
      .array(
        z
          .strictObject({
            category: z
              .literal('PayrollAndHR')
              .meta({
                description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
              }),
            label: z
              .string()
              .nullable()
              .meta({
                description:
                  'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
              }),
            value: z
              .string()
              .nullable()
              .meta({
                description:
                  'The custom date field value.  Common formats include MM-DD-CCYY, CCYY-MM-DD.',
              }),
          })
          .meta({ description: '' }),
      )
      .max(8)
      .meta({ description: 'Up to 8 custom fields of the date type value.' })
      .exactOptional(),
    customDropDownFields: z
      .array(
        z
          .strictObject({
            category: z
              .literal('PayrollAndHR')
              .meta({
                description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
              }),
            label: z
              .string()
              .nullable()
              .meta({
                description:
                  'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
              }),
            value: z
              .string()
              .nullable()
              .meta({
                description:
                  'The custom dropdown field value.  Values are configured in Web Pay Company > Setup > List Values > Lookup Values > Custom Fields: PayrollAndHR.  Max length: 10.',
              }),
          })
          .meta({ description: '' }),
      )
      .max(8)
      .meta({ description: 'Up to 8 custom fields of the dropdown type value.' })
      .exactOptional(),
    customNumberFields: z
      .array(
        z
          .strictObject({
            category: z
              .literal('PayrollAndHR')
              .meta({
                description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
              }),
            label: z
              .string()
              .nullable()
              .meta({
                description:
                  'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
              }),
            value: z
              .number()
              .nullable()
              .meta({ description: 'The custom number field value.  Decimal (18,6).' }),
          })
          .meta({ description: '' }),
      )
      .max(8)
      .meta({ description: 'Up to 8 custom fields of numeric type value.' })
      .exactOptional(),
    customTextFields: z
      .array(
        z
          .strictObject({
            category: z
              .literal('PayrollAndHR')
              .meta({
                description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
              }),
            label: z
              .string()
              .nullable()
              .meta({
                description:
                  'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
              }),
            value: z
              .string()
              .nullable()
              .meta({ description: 'The custom text field value.  Max length: 255.' }),
          })
          .meta({ description: '' }),
      )
      .max(8)
      .meta({ description: 'Up to 8 custom fields of text type value.' })
      .exactOptional(),
    departmentPosition: z
      .array(
        z
          .strictObject({
            changeReason: z
              .string()
              .nullable()
              .meta({
                description:
                  'Employee department/position change reason. Must match Company setup. <br  />Max length: 15',
              })
              .exactOptional(),
            clockBadgeNumber: z
              .string()
              .nullable()
              .meta({
                description:
                  'Employee clock badge number. Defaults to employeeId. <br  />Max length: 10',
              })
              .exactOptional(),
            costCenter1: z
              .string()
              .nullable()
              .meta({
                description:
                  'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
              })
              .exactOptional(),
            costCenter2: z
              .string()
              .nullable()
              .meta({
                description:
                  'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
              })
              .exactOptional(),
            costCenter3: z
              .string()
              .nullable()
              .meta({
                description:
                  'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
              })
              .exactOptional(),
            effectiveDate: z
              .string()
              .nullable()
              .meta({
                description:
                  'The date the position takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
              })
              .exactOptional(),
            employeeType: z
              .string()
              .nullable()
              .meta({
                description:
                  'Employee current employment type. Common values *RFT (Regular Full Time), RPT (Regular Part Time), SNL (Seasonal), TFT (Temporary Full Time), TPT (Temporary Part Time)*. <br  />Max length: 10',
              })
              .exactOptional(),
            equalEmploymentOpportunityClass: z
              .string()
              .nullable()
              .meta({
                description:
                  'Values are configured in Company > Setup > HR > EEO Classes.<br  /> Max length: 10',
              })
              .exactOptional(),
            isMinimumWageExempt: z
              .boolean()
              .nullable()
              .meta({ description: 'Indicates if employee is exempt from minimum wage.' })
              .exactOptional(),
            isOvertimeExempt: z
              .boolean()
              .nullable()
              .meta({ description: 'Indicates if employee is exempt from overtime.' })
              .exactOptional(),
            isSupervisorReviewer: z
              .boolean()
              .nullable()
              .meta({ description: 'Indicates if employee is a supervisor or reviewer.' })
              .exactOptional(),
            isUnionDuesCollected: z
              .boolean()
              .nullable()
              .meta({ description: 'Indicates if union dues are collected.' })
              .exactOptional(),
            isUnionInitiationCollected: z
              .boolean()
              .nullable()
              .meta({ description: 'Indicates if initiations fees are collected.' })
              .exactOptional(),
            jobTitle: z
              .string()
              .nullable()
              .meta({ description: 'Employee current job title. <br  />Max length: 50' })
              .exactOptional(),
            payGroup: z
              .string()
              .nullable()
              .meta({
                description: 'Employee pay group. Must match Company setup. <br  /> Max length: 20',
              })
              .exactOptional(),
            positionCode: z
              .string()
              .nullable()
              .meta({
                description:
                  'Employee position code. Must match Company setup.<br  />Max length: 20',
              })
              .exactOptional(),
            shift: z
              .string()
              .nullable()
              .meta({ description: 'Employee work shift.<br  />Max length: 255' })
              .exactOptional(),
            supervisorCompanyNumber: z
              .string()
              .nullable()
              .meta({
                description:
                  "Supervisor's company number. Defaults to employee company number.<br  />Max length: 9",
              })
              .exactOptional(),
            supervisorEmployeeId: z
              .string()
              .nullable()
              .meta({ description: 'EmployeeId of the supervisor. <br  />Max length: 10' })
              .exactOptional(),
            tipped: z
              .string()
              .nullable()
              .meta({ description: 'Indicates if employee receives tips.' })
              .exactOptional(),
            unionAffiliationDate: z
              .string()
              .nullable()
              .meta({
                description:
                  'Employee union affiliation effective date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
              })
              .exactOptional(),
            unionCode: z
              .string()
              .nullable()
              .meta({
                description: 'Employee union code. Must match Company setup. <br  />Max length: 10',
              })
              .exactOptional(),
            unionPosition: z
              .string()
              .nullable()
              .meta({
                description:
                  'Employee union position. Must match Company setup. <br  />Max length: 30',
              })
              .exactOptional(),
            workersCompensation: z
              .string()
              .nullable()
              .meta({
                description:
                  'Employee worker compensation code. Must match Company setup.<br  /> Max length: 10',
              })
              .exactOptional(),
          })
          .meta({ description: 'The Department Position model' }),
      )
      .max(1)
      .meta({
        description:
          'Add home department cost center, position, supervisor, reviewer, employment type, EEO class, pay settings, and union information.',
      })
      .exactOptional(),
    disabilityDescription: z
      .string()
      .nullable()
      .meta({ description: 'Indicates if employee has disability status.' })
      .exactOptional(),
    employeeId: z
      .string()
      .nullable()
      .meta({
        description:
          'Leave blank to have Web Pay automatically assign the next available employee ID.<br  /> Max length: 10',
      })
      .exactOptional(),
    ethnicity: z
      .string()
      .nullable()
      .meta({ description: 'Employee ethnicity.<br  /> Max length: 10' })
      .exactOptional(),
    federalTax: z
      .array(
        z
          .strictObject({
            amount: z
              .number()
              .nullable()
              .meta({ description: 'Tax amount. <br  />Decimal (12,2)' })
              .exactOptional(),
            deductionsAmount: z
              .number()
              .meta({
                description:
                  'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
              })
              .exactOptional(),
            dependentsAmount: z
              .number()
              .meta({
                description:
                  'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
              })
              .exactOptional(),
            exemptions: z
              .number()
              .nullable()
              .meta({ description: 'Federal tax exemptions value. <br  />Decimal (12,2)' })
              .exactOptional(),
            filingStatus: z
              .string()
              .nullable()
              .meta({
                description:
                  'Employee federal filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
              })
              .exactOptional(),
            higherRate: z
              .boolean()
              .meta({
                description:
                  'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
              })
              .exactOptional(),
            otherIncomeAmount: z
              .number()
              .meta({
                description:
                  'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
              })
              .exactOptional(),
            percentage: z
              .number()
              .nullable()
              .meta({ description: 'Tax percentage. <br  />Decimal (12,2)' })
              .exactOptional(),
            taxCalculationCode: z
              .string()
              .nullable()
              .meta({
                description:
                  'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
              })
              .exactOptional(),
            w4FormYear: z
              .int()
              .meta({ description: 'The federal W4 form year <br  />Integer' })
              .exactOptional(),
          })
          .meta({ description: 'The Federal Tax model' }),
      )
      .max(1)
      .meta({
        description:
          'Add federal tax amount type (taxCalculationCode), amount or percentage, filing status, and exemptions.',
      })
      .exactOptional(),
    firstName: z
      .string()
      .nullable()
      .meta({ description: 'Employee first name. <br  />Max length: 40' })
      .exactOptional(),
    fitwExemptReason: z
      .string()
      .nullable()
      .meta({
        description:
          'Reason code for FITW exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
      })
      .exactOptional(),
    futaExemptReason: z
      .string()
      .nullable()
      .meta({
        description:
          'Reason code for FUTA exemption. Common values are *501* (5019c)(3) Organization), *IC* (Independent Contractor).<br  /> Max length: 30',
      })
      .exactOptional(),
    gender: z
      .string()
      .nullable()
      .meta({
        description:
          'Employee gender. Common values *M* (Male), *F* (Female). <br  />Max length: 1',
      })
      .exactOptional(),
    homeAddress: z
      .array(
        z
          .strictObject({
            address1: z
              .string()
              .nullable()
              .meta({ description: '1st address line.<br  /> Max length: 40' })
              .exactOptional(),
            address2: z
              .string()
              .nullable()
              .meta({ description: '2nd address line. <br  /> Max length: 40' })
              .exactOptional(),
            city: z
              .string()
              .nullable()
              .meta({ description: 'City.<br  /> Max length: 40' })
              .exactOptional(),
            country: z
              .string()
              .nullable()
              .meta({ description: 'Country.<br  /> Max length: 30' })
              .exactOptional(),
            county: z
              .string()
              .nullable()
              .meta({ description: 'County.<br  /> Max length: 30' })
              .exactOptional(),
            emailAddress: z
              .string()
              .nullable()
              .meta({ description: 'Email. <br  />Max length: 50' })
              .exactOptional(),
            mobilePhone: z
              .string()
              .nullable()
              .meta({ description: 'Mobile phone number.<br  /> Max length: 12' })
              .exactOptional(),
            phone: z
              .string()
              .nullable()
              .meta({ description: 'Phone number.<br  /> Max length: 12' })
              .exactOptional(),
            postalCode: z
              .string()
              .nullable()
              .meta({ description: 'Postal code.<br  /> Max length: 10' })
              .exactOptional(),
            state: z
              .string()
              .nullable()
              .meta({ description: 'State or province.<br  /> Max length: 2' })
              .exactOptional(),
          })
          .meta({ description: 'The address model' }),
      )
      .max(1)
      .meta({
        description: "Add employee's home address, personal phone numbers, and personal email.",
      })
      .exactOptional(),
    isEmployee943: z
      .boolean()
      .nullable()
      .meta({ description: 'Indicates if employee in agriculture or farming.' })
      .exactOptional(),
    isSmoker: z
      .boolean()
      .nullable()
      .meta({ description: 'Indicates if employee is a smoker.' })
      .exactOptional(),
    lastName: z
      .string()
      .nullable()
      .meta({ description: 'Employee last name. <br  />Max length: 40' })
      .exactOptional(),
    localTax: z
      .array(
        z
          .strictObject({
            exemptions: z
              .number()
              .nullable()
              .meta({ description: 'Local tax exemptions value.<br  />Decimal (12,2)' })
              .exactOptional(),
            exemptions2: z
              .number()
              .nullable()
              .meta({ description: 'Local tax exemptions 2 value.<br  />Decimal (12,2)' })
              .exactOptional(),
            filingStatus: z
              .string()
              .nullable()
              .meta({
                description:
                  'Employee local tax filing status. Must match specific local tax setup. <br  /> Max length: 50',
              })
              .exactOptional(),
            residentPSD: z
              .string()
              .nullable()
              .meta({
                description:
                  'Resident PSD (political subdivision code) applicable in PA. Must match Company setup.<br  /> Max length: 9',
              })
              .exactOptional(),
            taxCode: z
              .string()
              .nullable()
              .meta({ description: 'Local tax code.<br  />Max length: 50' })
              .exactOptional(),
            workPSD: z
              .string()
              .nullable()
              .meta({
                description: 'Work location PSD. Must match Company setup. <br  /> Max length: 9',
              })
              .exactOptional(),
          })
          .meta({ description: 'The Local Tax model' }),
      )
      .max(5)
      .meta({
        description: 'Add local tax code, filing status, and exemptions including PA-PSD taxes.',
      })
      .exactOptional(),
    mainDirectDeposit: z
      .array(
        z
          .strictObject({
            accountNumber: z
              .string()
              .nullable()
              .meta({
                description:
                  'Account number, entered without special characters and spaces. <br  />Max length: 17',
              })
              .exactOptional(),
            accountType: z
              .string()
              .nullable()
              .meta({
                description:
                  'Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br   />Max length: 1',
              })
              .exactOptional(),
            isSkipPreNote: z
              .boolean()
              .nullable()
              .meta({ description: 'Indicates if account will not pre-note.' })
              .exactOptional(),
            preNoteDate: z
              .string()
              .nullable()
              .meta({
                description:
                  'Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
              })
              .exactOptional(),
            routingNumber: z
              .string()
              .nullable()
              .meta({
                description:
                  'ABA Transit Routing Number, entered without dashes or spaces. <br  />Max length: 9',
              })
              .exactOptional(),
          })
          .meta({ description: 'The Main Direct Deposit model' }),
      )
      .max(1)
      .meta({
        description:
          'Add the main direct deposit account. After deposits are made to any additional direct deposit accounts, the remaining net check is deposited in the main direct deposit account. IMPORTANT: A direct deposit update will remove ALL existing main and additional direct deposit information in WebPay and replace with what is provided on the request. GET API will not return direct deposit data.',
      })
      .exactOptional(),
    maritalStatus: z
      .string()
      .nullable()
      .meta({
        description:
          'Employee marital status. Common values *D (Divorced), M (Married), S (Single), W (Widowed)*. <br  />Max length: 10',
      })
      .exactOptional(),
    medExemptReason: z
      .string()
      .nullable()
      .meta({
        description:
          'Reason code for Medicare exemption. Common values are *501* (5019c)(3) Organization), *IC* (Independent Contractor).<br  /> Max length: 30',
      })
      .exactOptional(),
    middleName: z
      .string()
      .nullable()
      .meta({ description: 'Employee middle name.<br  /> Max length: 20' })
      .exactOptional(),
    nonPrimaryStateTax: z
      .array(
        z
          .strictObject({
            amount: z
              .number()
              .nullable()
              .meta({ description: 'State tax code.<br  /> Max length: 50' })
              .exactOptional(),
            deductionsAmount: z
              .number()
              .meta({
                description:
                  'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
              })
              .exactOptional(),
            dependentsAmount: z
              .number()
              .meta({
                description:
                  'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
              })
              .exactOptional(),
            exemptions: z
              .number()
              .nullable()
              .meta({ description: 'State tax exemptions value.<br  />Decimal (12,2)' })
              .exactOptional(),
            exemptions2: z
              .number()
              .nullable()
              .meta({ description: 'State tax exemptions 2 value.<br  />Decimal (12,2)' })
              .exactOptional(),
            filingStatus: z
              .string()
              .nullable()
              .meta({
                description:
                  'Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
              })
              .exactOptional(),
            higherRate: z
              .boolean()
              .meta({
                description:
                  'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
              })
              .exactOptional(),
            otherIncomeAmount: z
              .number()
              .meta({
                description:
                  'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
              })
              .exactOptional(),
            percentage: z
              .number()
              .nullable()
              .meta({ description: 'State Tax percentage. <br  />Decimal (12,2)' })
              .exactOptional(),
            reciprocityCode: z
              .string()
              .nullable()
              .meta({
                description: 'Non-primary state tax reciprocity code.<br  /> Max length: 50',
              })
              .exactOptional(),
            specialCheckCalc: z
              .string()
              .nullable()
              .meta({
                description:
                  'Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br  />Max length: 10',
              })
              .exactOptional(),
            taxCalculationCode: z
              .string()
              .nullable()
              .meta({
                description:
                  'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
              })
              .exactOptional(),
            taxCode: z
              .string()
              .nullable()
              .meta({ description: 'State tax code.<br  /> Max length: 50' })
              .exactOptional(),
            w4FormYear: z
              .int()
              .meta({ description: 'The state W4 form year <br  />Integer' })
              .exactOptional(),
          })
          .meta({ description: 'The Non-Primary State Tax model' }),
      )
      .max(1)
      .meta({
        description:
          'Add non-primary state tax code, amount type (taxCalculationCode), amount or percentage, filing status, exemptions, supplemental check (specialCheckCalc), and reciprocity code information.',
      })
      .exactOptional(),
    preferredName: z
      .string()
      .nullable()
      .meta({ description: 'Employee preferred display name.<br  /> Max length: 20' })
      .exactOptional(),
    primaryPayRate: z
      .array(
        z
          .strictObject({
            baseRate: z
              .number()
              .nullable()
              .meta({
                description: 'Employee base rate, used for Hourly employees. <br  />Decimal (12,2)',
              })
              .exactOptional(),
            changeReason: z
              .string()
              .nullable()
              .meta({ description: 'Pay rate change reason.<br  /> Max length: 30' })
              .exactOptional(),
            defaultHours: z
              .number()
              .nullable()
              .meta({
                description:
                  'Employee default hours consistently worked. If autoPayType is set to D, employee will be paid hourly base rate for the defaultHours. <br  />Decimal (12,2)',
              })
              .exactOptional(),
            effectiveDate: z
              .string()
              .nullable()
              .meta({
                description:
                  "The date the employee's pay rate takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.",
              })
              .exactOptional(),
            isAutoPay: z
              .boolean()
              .nullable()
              .meta({
                description:
                  'If set to *True*, employee will be paid automatically using deafultHours.',
              })
              .exactOptional(),
            payFrequency: z
              .string()
              .nullable()
              .meta({
                description:
                  'Employee current pay frequency. Common values are *A (Annual), B (Bi-Weekly), D (Daily), M (Monthly), S (Semi-Monthly), Q (Quarterly), W (Weekly)*. <br  />Max length: 5',
              })
              .exactOptional(),
            payGrade: z
              .string()
              .nullable()
              .meta({
                description: 'Employee pay grade. Must match Company setup. <br  /> Max length: 10',
              })
              .exactOptional(),
            payType: z
              .string()
              .nullable()
              .meta({
                description:
                  'Employee pay type (rate code). Valid values are *Hourly* or *Salary*. <br  />Max length: 10',
              })
              .exactOptional(),
            ratePer: z
              .string()
              .nullable()
              .meta({
                description:
                  'Employee base rate frequency used with payType Hourly. Common values are *Hour, Week*. Default is Hour. <br  />Max length: 10',
              })
              .exactOptional(),
            salary: z
              .number()
              .nullable()
              .meta({
                description:
                  'Employee gross salary per pay period used with payType Salary.<br  />Decimal (12,6)',
              })
              .exactOptional(),
          })
          .meta({ description: 'The Primary Pay Rate model' }),
      )
      .max(1)
      .meta({ description: 'Add hourly or salary pay rate, effective date, and pay frequency.' })
      .exactOptional(),
    primaryStateTax: z
      .array(
        z
          .strictObject({
            amount: z
              .number()
              .nullable()
              .meta({ description: 'State tax code.<br  /> Max length: 50' })
              .exactOptional(),
            deductionsAmount: z
              .number()
              .meta({
                description:
                  'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
              })
              .exactOptional(),
            dependentsAmount: z
              .number()
              .meta({
                description:
                  'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
              })
              .exactOptional(),
            exemptions: z
              .number()
              .nullable()
              .meta({ description: 'State tax exemptions value.<br  />Decimal (12,2)' })
              .exactOptional(),
            exemptions2: z
              .number()
              .nullable()
              .meta({ description: 'State tax exemptions 2 value.<br  />Decimal (12,2)' })
              .exactOptional(),
            filingStatus: z
              .string()
              .nullable()
              .meta({
                description:
                  'Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
              })
              .exactOptional(),
            higherRate: z
              .boolean()
              .meta({
                description:
                  'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
              })
              .exactOptional(),
            otherIncomeAmount: z
              .number()
              .meta({
                description:
                  'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
              })
              .exactOptional(),
            percentage: z
              .number()
              .nullable()
              .meta({ description: 'State Tax percentage. <br  />Decimal (12,2)' })
              .exactOptional(),
            specialCheckCalc: z
              .string()
              .nullable()
              .meta({
                description:
                  'Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br  />Max length: 10',
              })
              .exactOptional(),
            taxCalculationCode: z
              .string()
              .nullable()
              .meta({
                description:
                  'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
              })
              .exactOptional(),
            taxCode: z
              .string()
              .nullable()
              .meta({ description: 'State tax code.<br  /> Max length: 50' })
              .exactOptional(),
            w4FormYear: z
              .int()
              .meta({ description: 'The state W4 form year <br  />Integer' })
              .exactOptional(),
          })
          .meta({ description: 'The State Tax model' }),
      )
      .max(1)
      .meta({
        description:
          'Add primary state tax code, amount type (taxCalculationCode), amount or percentage, filing status, exemptions, and supplemental check (specialCheckCalc) information. Only one primary state is allowed.',
      })
      .exactOptional(),
    priorLastName: z
      .string()
      .nullable()
      .meta({ description: 'Prior last name if applicable.<br  />Max length: 40' })
      .exactOptional(),
    salutation: z
      .string()
      .nullable()
      .meta({ description: 'Employee preferred salutation. <br  />Max length: 10' })
      .exactOptional(),
    sitwExemptReason: z
      .string()
      .nullable()
      .meta({
        description:
          'Reason code for SITW exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
      })
      .exactOptional(),
    ssExemptReason: z
      .string()
      .nullable()
      .meta({
        description:
          'Reason code for Social Security exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
      })
      .exactOptional(),
    ssn: z
      .string()
      .nullable()
      .meta({
        description:
          'Employee social security number. Leave it blank if valid social security number not available. <br  />Max length: 11',
      })
      .exactOptional(),
    status: z
      .array(
        z
          .strictObject({
            adjustedSeniorityDate: z
              .string()
              .nullable()
              .meta({
                description:
                  'Adjusted seniority date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
              })
              .exactOptional(),
            changeReason: z
              .string()
              .nullable()
              .meta({
                description:
                  'Employee status change reason. Must match Company setup.<br  /> Max length: 15',
              })
              .exactOptional(),
            effectiveDate: z
              .string()
              .nullable()
              .meta({ description: 'Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.' })
              .exactOptional(),
            employeeStatus: z
              .string()
              .nullable()
              .meta({
                description:
                  'Employee current work status. Common values are *A* (Active), *L* (Leave of Absence), *T* (Terminated). <br  />Max length: 20',
              })
              .exactOptional(),
            hireDate: z
              .string()
              .nullable()
              .meta({
                description:
                  'Employee hired date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
              })
              .exactOptional(),
            isEligibleForRehire: z
              .boolean()
              .nullable()
              .meta({ description: 'Indicates if employee eligible for rehire.' })
              .exactOptional(),
          })
          .meta({ description: 'The employee status model' }),
      )
      .max(1)
      .meta({
        description:
          'Add employee status, change reason, effective date, and adjusted seniority date. Note that companies that are still in Implementation cannot hire future employees.',
      })
      .exactOptional(),
    suffix: z
      .string()
      .nullable()
      .meta({
        description: 'Employee name suffix. Common values are *Jr, Sr, II*.<br  />Max length: 30',
      })
      .exactOptional(),
    suiExemptReason: z
      .string()
      .nullable()
      .meta({
        description:
          'Reason code for SUI exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
      })
      .exactOptional(),
    suiState: z
      .string()
      .nullable()
      .meta({
        description: 'Employee SUI (State Unemployment Insurance) state. <br  />Max length: 2',
      })
      .exactOptional(),
    taxDistributionCode1099R: z
      .string()
      .nullable()
      .meta({
        description:
          'Employee 1099R distribution code. Common values are *7* (Normal Distribution), *F* (Charitable Gift Annuity). <br  />Max length: 1',
      })
      .exactOptional(),
    taxForm: z
      .string()
      .nullable()
      .meta({
        description:
          'Employee tax form for reporting income. Valid values are *W2, 1099M, 1099R*. Default is W2. <br  />Max length: 15',
      })
      .exactOptional(),
    veteranDescription: z
      .string()
      .nullable()
      .meta({ description: 'Indicates if employee is a veteran.' })
      .exactOptional(),
    webTime: z
      .strictObject({
        badgeNumber: z
          .string()
          .nullable()
          .meta({
            description:
              'Badge number usually issued for time and attendance system use. <br  />Max length: 50',
          })
          .exactOptional(),
        chargeRate: z
          .number()
          .nullable()
          .meta({
            description:
              'Rate to be charged to third party for time worked by the employee. It is most commonly referenced in the Cost Center Charge, Cost Center Charge vs. Cost Reports, and the Customer Invoice time and attendance reports. <br  />Decimal (12,2)',
          })
          .exactOptional(),
        isTimeLaborEnabled: z
          .boolean()
          .nullable()
          .meta({
            description: 'If set to true, changes to employee data will be reflected in Web Time.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Add Web Time badge number and charge rate and synchronize Web Pay and Web Time employee data.',
      })
      .exactOptional(),
    workAddress: z
      .array(
        z
          .strictObject({
            address1: z
              .string()
              .nullable()
              .meta({ description: '1st address line.<br  /> Max length: 40' })
              .exactOptional(),
            address2: z
              .string()
              .nullable()
              .meta({ description: '2nd address line. <br  /> Max length: 40' })
              .exactOptional(),
            city: z
              .string()
              .nullable()
              .meta({ description: 'City.<br  /> Max length: 40' })
              .exactOptional(),
            country: z
              .string()
              .nullable()
              .meta({ description: 'Country.<br  /> Max length: 30' })
              .exactOptional(),
            county: z
              .string()
              .nullable()
              .meta({ description: 'County.<br  /> Max length: 30' })
              .exactOptional(),
            emailAddress: z
              .string()
              .nullable()
              .meta({ description: 'Email. <br  />Max length: 50' })
              .exactOptional(),
            mobilePhone: z
              .string()
              .nullable()
              .meta({ description: 'Mobile phone number.<br  /> Max length: 12' })
              .exactOptional(),
            pager: z
              .string()
              .nullable()
              .meta({ description: 'Employee pager number.<br  /> Max length: 20' })
              .exactOptional(),
            phone: z
              .string()
              .nullable()
              .meta({ description: 'Phone number.<br  /> Max length: 12' })
              .exactOptional(),
            phoneExtension: z
              .string()
              .nullable()
              .meta({ description: 'Phone number extension.<br  /> Max length: 10' })
              .exactOptional(),
            postalCode: z
              .string()
              .nullable()
              .meta({ description: 'Postal code.<br  /> Max length: 10' })
              .exactOptional(),
            state: z
              .string()
              .nullable()
              .meta({ description: 'State or province.<br  /> Max length: 2' })
              .exactOptional(),
          })
          .meta({ description: 'The address model' }),
      )
      .max(1)
      .meta({
        description:
          "Add employee's work address, phone numbers, and email. Work Location drop down field is not included.",
      })
      .exactOptional(),
    workEligibility: z
      .array(
        z
          .strictObject({
            alienOrAdmissionDocumentNumber: z
              .string()
              .nullable()
              .meta({
                description:
                  "Employee USCIS or Admission Number. <br  /> Must be 7-10 characters and may begin with an 'A'",
              })
              .exactOptional(),
            attestedDate: z
              .string()
              .nullable()
              .meta({
                description:
                  'The date the I-9 Verification form was attested by Employer or Authorized representative. Common formats are *MM-DD-CCYY, CCYY-MM-DD*.',
              })
              .exactOptional(),
            countryOfIssuance: z
              .string()
              .nullable()
              .meta({
                description:
                  'If Foreign Passport number is provided, provide its country of issuance. Must match Paylocity setup.<br  /> Max length: 30',
              })
              .exactOptional(),
            foreignPassportNumber: z
              .string()
              .nullable()
              .meta({ description: 'Foreign Passport Number.<br  /> Max length: 50' })
              .exactOptional(),
            i94AdmissionNumber: z
              .string()
              .nullable()
              .meta({
                description: 'Form I-94 admission number.<br  /> Must be 11 numeric characters',
              })
              .exactOptional(),
            i9DateVerified: z
              .string()
              .nullable()
              .meta({ description: 'Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.' })
              .exactOptional(),
            i9Notes: z
              .string()
              .nullable()
              .meta({ description: "Notes regarding employee's i9.<br  /> Max length: 4000" })
              .exactOptional(),
            isI9Verified: z
              .boolean()
              .nullable()
              .meta({ description: 'Indicates if employee I9 is verified.' })
              .exactOptional(),
            isSsnVerified: z
              .boolean()
              .nullable()
              .meta({ description: 'Indicates if employee SSN is verified.' })
              .exactOptional(),
            ssnDateVerified: z
              .string()
              .nullable()
              .meta({
                description:
                  'The date of employer verification of employee SSN. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
              })
              .exactOptional(),
            ssnNotes: z
              .string()
              .nullable()
              .meta({ description: "Notes regarding employee's SSN.<br  /> Max length: 4000" })
              .exactOptional(),
            visaType: z
              .string()
              .nullable()
              .meta({
                description:
                  'Employee Visa type. Must match one of the system coded values.<br  /> Max length: 100',
              })
              .exactOptional(),
            workAuthorization: z
              .string()
              .nullable()
              .meta({
                description:
                  'Employee work authorization. Must match one of the system coded values.<br  /> Max length: 100',
              })
              .exactOptional(),
            workUntil: z
              .string()
              .nullable()
              .meta({
                description:
                  'End date of employee work eligibility.  Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The Work Eligibility model' }),
      )
      .max(1)
      .meta({ description: 'Add I-9 work authorization information.' })
      .exactOptional(),
  })
  .meta({ description: 'The staged employee model' })

export type StagedEmployee = z.infer<typeof StagedEmployeeSchema>

export const StateTaxSchema = z
  .strictObject({
    amount: z
      .number()
      .nullable()
      .meta({ description: 'State tax code.<br  /> Max length: 50' })
      .exactOptional(),
    deductionsAmount: z
      .number()
      .meta({
        description:
          'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
      })
      .exactOptional(),
    dependentsAmount: z
      .number()
      .meta({
        description:
          'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
      })
      .exactOptional(),
    exemptions: z
      .number()
      .nullable()
      .meta({ description: 'State tax exemptions value.<br  />Decimal (12,2)' })
      .exactOptional(),
    exemptions2: z
      .number()
      .nullable()
      .meta({ description: 'State tax exemptions 2 value.<br  />Decimal (12,2)' })
      .exactOptional(),
    filingStatus: z
      .string()
      .nullable()
      .meta({
        description:
          'Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
      })
      .exactOptional(),
    higherRate: z
      .boolean()
      .meta({
        description:
          'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
      })
      .exactOptional(),
    otherIncomeAmount: z
      .number()
      .meta({
        description:
          'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
      })
      .exactOptional(),
    percentage: z
      .number()
      .nullable()
      .meta({ description: 'State Tax percentage. <br  />Decimal (12,2)' })
      .exactOptional(),
    specialCheckCalc: z
      .string()
      .nullable()
      .meta({
        description:
          'Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br  />Max length: 10',
      })
      .exactOptional(),
    taxCalculationCode: z
      .string()
      .nullable()
      .meta({
        description:
          'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
      })
      .exactOptional(),
    taxCode: z
      .string()
      .nullable()
      .meta({ description: 'State tax code.<br  /> Max length: 50' })
      .exactOptional(),
    w4FormYear: z
      .int()
      .meta({ description: 'The state W4 form year <br  />Integer' })
      .exactOptional(),
  })
  .meta({ description: 'The State Tax model' })

export type StateTax = z.infer<typeof StateTaxSchema>

export const TrackingNumberResponseSchema = z
  .object({
    trackingNumber: z.string().meta({ description: 'The unique tracking number' }).exactOptional(),
  })
  .meta({ description: 'The Tracking Number Response model' })

export type TrackingNumberResponse = z.infer<typeof TrackingNumberResponseSchema>

export const PaylocityAuthSecurityScheme = {
  flows: {
    clientCredentials: {
      scopes: { WebLinkAPI: 'Web Link Api' },
      tokenUrl: 'https://api.paylocity.com/IdentityServer/connect/token',
    },
  },
  type: 'oauth2',
}

export const EmployeeRequestBody = {
  content: { 'application/json': { schema: EmployeeSchema } },
  description: 'Employee Model',
  required: true,
}

export const getV2CompaniesCompanyIdCodesCodeResourceHandler = defineHandler({
  param: z.object({ companyId: z.string(), codeResource: z.string() }),
  response: z.array(CompanyCodesSchema),
})

export const getV2CompaniesCompanyIdCustomfieldsCategoryHandler = defineHandler({
  param: z.object({ companyId: z.string(), category: z.string() }),
  response: z.array(CustomFieldDefinitionSchema),
})

export const postV2CompaniesCompanyIdEmployeesHandler = defineHandler({
  param: z.object({ companyId: z.string() }),
  json: EmployeeSchema,
  response: EmployeeIdResponseSchema,
})

export const getV2CompaniesCompanyIdEmployeesIndexHandler = defineHandler({
  param: z.object({ companyId: z.string() }),
  query: z.object({
    pagesize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pagenumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    includetotalcount: z.stringbool().exactOptional(),
  }),
  response: z.array(EmployeeInfoSchema),
})

export const getV2CompaniesCompanyIdEmployeesEmployeeIdHandler = defineHandler({
  param: z.object({ companyId: z.string(), employeeId: z.string() }),
  response: EmployeeSchema,
})

export const patchV2CompaniesCompanyIdEmployeesEmployeeIdHandler = defineHandler({
  param: z.object({ companyId: z.string(), employeeId: z.string() }),
  json: EmployeeSchema,
})

export const putV2CompaniesCompanyIdEmployeesEmployeeIdAdditionalRatesHandler = defineHandler({
  param: z.object({ companyId: z.string(), employeeId: z.string() }),
  json: AdditionalRateSchema,
})

export const putV2CompaniesCompanyIdEmployeesEmployeeIdBenefitSetupHandler = defineHandler({
  param: z.object({ companyId: z.string(), employeeId: z.string() }),
  json: BenefitSetupSchema,
})

export const getV2CompaniesCompanyIdEmployeesEmployeeIdDirectDepositHandler = defineHandler({
  param: z.object({ companyId: z.string(), employeeId: z.string() }),
  response: z.array(DirectDepositSchema),
})

export const getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsHandler = defineHandler({
  param: z.object({ companyId: z.string(), employeeId: z.string() }),
  response: z.array(EarningSchema),
})

export const putV2CompaniesCompanyIdEmployeesEmployeeIdEarningsHandler = defineHandler({
  param: z.object({ companyId: z.string(), employeeId: z.string() }),
  json: EarningSchema,
})

export const getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeHandler = defineHandler({
  param: z.object({ companyId: z.string(), employeeId: z.string(), earningCode: z.string() }),
  response: z.array(EarningSchema),
})

export const getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeStartDateHandler =
  defineHandler({
    param: z.object({
      companyId: z.string(),
      employeeId: z.string(),
      earningCode: z.string(),
      startDate: z.string(),
    }),
    response: EarningSchema,
  })

export const deleteV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeStartDateHandler =
  defineHandler({
    param: z.object({
      companyId: z.string(),
      employeeId: z.string(),
      earningCode: z.string(),
      startDate: z.string(),
    }),
  })

export const putV2CompaniesCompanyIdEmployeesEmployeeIdEmergencyContactsHandler = defineHandler({
  param: z.object({ companyId: z.string(), employeeId: z.string() }),
  json: EmergencyContactSchema,
})

export const getV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesHandler = defineHandler({
  param: z.object({ companyId: z.string(), employeeId: z.string() }),
  response: z.array(LocalTaxSchema),
})

export const postV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesHandler = defineHandler({
  param: z.object({ companyId: z.string(), employeeId: z.string() }),
  json: LocalTaxSchema,
})

export const getV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesTaxCodeHandler = defineHandler({
  param: z.object({ companyId: z.string(), employeeId: z.string(), taxCode: z.string() }),
  response: z.array(LocalTaxSchema),
})

export const deleteV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesTaxCodeHandler = defineHandler({
  param: z.object({ companyId: z.string(), employeeId: z.string(), taxCode: z.string() }),
})

export const putV2CompaniesCompanyIdEmployeesEmployeeIdNonprimaryStateTaxHandler = defineHandler({
  param: z.object({ companyId: z.string(), employeeId: z.string() }),
  json: NonPrimaryStateTaxSchema,
})

export const getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearHandler =
  defineHandler({
    param: z.object({ companyId: z.string(), employeeId: z.string(), year: z.string() }),
    query: z.object({
      pagesize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pagenumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      includetotalcount: z.stringbool().exactOptional(),
      codegroup: z.string().exactOptional(),
    }),
    response: z.array(PayStatementDetailsSchema),
  })

export const getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearCheckDateHandler =
  defineHandler({
    param: z.object({
      companyId: z.string(),
      employeeId: z.string(),
      year: z.string(),
      checkDate: z.string(),
    }),
    query: z.object({
      pagesize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pagenumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      includetotalcount: z.stringbool().exactOptional(),
      codegroup: z.string().exactOptional(),
    }),
    response: z.array(PayStatementDetailsSchema),
  })

export const getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearHandler =
  defineHandler({
    param: z.object({ companyId: z.string(), employeeId: z.string(), year: z.string() }),
    query: z.object({
      pagesize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pagenumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      includetotalcount: z.stringbool().exactOptional(),
      codegroup: z.string().exactOptional(),
    }),
    response: z.array(PayStatementSummarySchema),
  })

export const getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearCheckDateHandler =
  defineHandler({
    param: z.object({
      companyId: z.string(),
      employeeId: z.string(),
      year: z.string(),
      checkDate: z.string(),
    }),
    query: z.object({
      pagesize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pagenumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      includetotalcount: z.stringbool().exactOptional(),
      codegroup: z.string().exactOptional(),
    }),
    response: z.array(PayStatementSummarySchema),
  })

export const putV2CompaniesCompanyIdEmployeesEmployeeIdPrimaryStateTaxHandler = defineHandler({
  param: z.object({ companyId: z.string(), employeeId: z.string() }),
  json: StateTaxSchema,
})

export const getV2CompaniesCompanyIdEmployeesEmployeeIdSensitivedataHandler = defineHandler({
  param: z.object({ companyId: z.string(), employeeId: z.string() }),
  response: z.array(SensitiveDataSchema),
})

export const putV2CompaniesCompanyIdEmployeesEmployeeIdSensitivedataHandler = defineHandler({
  param: z.object({ companyId: z.string(), employeeId: z.string() }),
  json: SensitiveDataSchema,
})

export const getV2CompaniesCompanyIdOpenapiHandler = defineHandler({
  param: z.object({ companyId: z.string() }),
  header: z.object({ authorization: z.string() }),
})

export const postV2CredentialsSecretsHandler = defineHandler({
  json: AddClientSecretSchema,
  response: z.array(ClientCredentialsResponseSchema),
})

export const postV2WeblinkstagingCompaniesCompanyIdEmployeesNewemployeesHandler = defineHandler({
  param: z.object({ companyId: z.string() }),
  json: StagedEmployeeSchema,
  response: z.array(TrackingNumberResponseSchema),
})

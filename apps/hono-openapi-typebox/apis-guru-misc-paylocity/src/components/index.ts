import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AddClientSecretSchema = Type.Object(
  {
    code: Type.String({
      description:
        "A value sent with the 'ACTION NEEDED: Web Link API Credentials Expiring Soon.' email notification.",
    }),
  },
  { ref: 'addClientSecret', description: 'The Add Client Secret Request Model' },
)

export type AddClientSecret = Static<typeof AddClientSecretSchema>

export const AdditionalRateSchema = Type.Object(
  {
    changeReason: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Not required. If populated, must match one of the system coded values available in the Additional Rates Change Reason drop down.<br />',
        }),
        Type.Null(),
      ]),
    ),
    costCenter1: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 1 drop down. This cell must be in a text format.<br />',
        }),
        Type.Null(),
      ]),
    ),
    costCenter2: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 2 drop down. This cell must be in a text format.<br />',
        }),
        Type.Null(),
      ]),
    ),
    costCenter3: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 3 drop down. This cell must be in a text format.<br />',
        }),
        Type.Null(),
      ]),
    ),
    effectiveDate: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Required. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
        }),
        Type.Null(),
      ]),
    ),
    endCheckDate: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Not required. Must match one of the system coded check dates available in the Additional Rates End Check Date drop down. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
        }),
        Type.Null(),
      ]),
    ),
    job: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Not required. If populated, must match one of the system coded values available in the Additional Rates Job drop down.<br />',
        }),
        Type.Null(),
      ]),
    ),
    rate: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'Required. Enter dollar amount that corresponds to the Per selection.<br />',
        }),
        Type.Null(),
      ]),
    ),
    rateCode: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Required. If populated, must match one of the system coded values available in the Additional Rates Rate Code drop down.<br />',
        }),
        Type.Null(),
      ]),
    ),
    rateNotes: Type.Optional(
      Type.Union([
        Type.String({ description: 'Not required.<br  />Max length: 4000<br />' }),
        Type.Null(),
      ]),
    ),
    ratePer: Type.Optional(
      Type.Union([
        Type.String({ description: 'Required. Valid values are HOUR or WEEK.<br />' }),
        Type.Null(),
      ]),
    ),
    shift: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Not required. If populated, must match one of the system coded values available in the Additional Rates Shift drop down.<br />',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'additionalRate',
    additionalProperties: false,
    description: 'The additional pay rate model',
  },
)

export type AdditionalRate = Static<typeof AdditionalRateSchema>

export const BenefitSetupSchema = Type.Object(
  {
    benefitClass: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Benefit Class code. Values are configured in Web Pay Company > Setup > Benefits > Classes.<br  />Max length: 30',
        }),
        Type.Null(),
      ]),
    ),
    benefitClassEffectiveDate: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Date when Benefit Class takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
        }),
        Type.Null(),
      ]),
    ),
    benefitSalary: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Salary used to configure benefits.<br  />Decimal(12,2)' }),
        Type.Null(),
      ]),
    ),
    benefitSalaryEffectiveDate: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Date when Benefit Salary takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
        }),
        Type.Null(),
      ]),
    ),
    doNotApplyAdministrativePeriod: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Applicable only for HR Enhanced clients and Benefit Classes with ACA Employment Type of Full Time.',
        }),
        Type.Null(),
      ]),
    ),
    isMeasureAcaEligibility: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Only valid for HR Enhanced clients and Benefit Classes that are ACA Employment Type of Full Time.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'benefitSetup', additionalProperties: false, description: 'The benefit setup model' },
)

export type BenefitSetup = Static<typeof BenefitSetupSchema>

export const ClientCredentialsResponseSchema = Type.Object(
  {
    clientSecret: Type.Optional(
      Type.Union([Type.String({ description: "The client's secret" }), Type.Null()]),
    ),
    clientSecretExpirationDate: Type.Optional(
      Type.Union([
        Type.String({ description: "The client's secret expiration date" }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'clientCredentialsResponse',
    additionalProperties: false,
    description: 'The Client Credentials Response Model',
  },
)

export type ClientCredentialsResponse = Static<typeof ClientCredentialsResponseSchema>

export const CompanyCodesSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union([Type.String({ description: 'Code.<br  /> Max length: 40' }), Type.Null()]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'Description. <br  /> Max length: 150' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'companyCodes', additionalProperties: false, description: 'The Company Codes model' },
)

export type CompanyCodes = Static<typeof CompanyCodesSchema>

export const CustomFieldDefinitionSchema = Type.Object(
  {
    category: Type.Optional(Type.String({ description: 'The custom field category.' })),
    defaultValue: Type.Optional(
      Type.String({ description: 'Specifies the default value of the custom field.' }),
    ),
    isRequired: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the custom field is required.' }),
    ),
    label: Type.Optional(Type.String({ description: 'The custom field label.' })),
    type: Type.Optional(Type.String({ description: 'The custom field type.' })),
    values: Type.Optional(
      Type.Array(
        Type.Object(
          {
            code: Type.Optional(Type.String({ description: 'The custom field code.' })),
            description: Type.Optional(
              Type.String({ description: 'The custom field description.' }),
            ),
          },
          { description: '' },
        ),
        { description: 'A set of values that are applicable to the custom field.' },
      ),
    ),
  },
  { ref: 'customFieldDefinition', description: '' },
)

export type CustomFieldDefinition = Static<typeof CustomFieldDefinitionSchema>

export const DirectDepositSchema = Type.Object(
  {
    additionalDirectDeposit: Type.Optional(
      Type.Array(
        Type.Object(
          {
            accountNumber: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Account number, entered without special characters and spaces. <br  />Max length: 17<br />',
                }),
                Type.Null(),
              ]),
            ),
            accountType: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br   />Max length: 1<br />',
                }),
                Type.Null(),
              ]),
            ),
            amount: Type.Optional(
              Type.Union([
                Type.Number({
                  description:
                    'Amount value to be deposited to the account.<br  />Decimal (12,2)<br />',
                }),
                Type.Null(),
              ]),
            ),
            amountType: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Amount type to indicate the context of the amount. Common values are *F* (FLAT), *F-* (Net Minus), *P* (Percent). <br  /> Max length: 5<br />',
                }),
                Type.Null(),
              ]),
            ),
            blockSpecial: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Indicates if direct deposit should be blocked when special check types such as Bonus are processed.<br />',
                }),
                Type.Null(),
              ]),
            ),
            isSkipPreNote: Type.Optional(
              Type.Union([
                Type.Boolean({ description: 'Indicates if account will not pre-note.<br />' }),
                Type.Null(),
              ]),
            ),
            nameOnAccount: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    "Name on the bank account. Defaults to employee's name. <br  />Max length: 30<br />",
                }),
                Type.Null(),
              ]),
            ),
            preNoteDate: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
                }),
                Type.Null(),
              ]),
            ),
            routingNumber: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'ABA Transit Routing Number, entered without dashes or spaces. <br  />Max length: 9<br />',
                }),
                Type.Null(),
              ]),
            ),
          },
          { additionalProperties: false, description: 'The additional direct deposit model' },
        ),
        { description: 'Additional Direct Deposits that are not the main Direct Deposit.' },
      ),
    ),
    mainDirectDeposit: Type.Optional(
      Type.Object(
        {
          accountNumber: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Account number, entered without special characters and spaces. <br  />Max length: 17',
              }),
              Type.Null(),
            ]),
          ),
          accountType: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br   />Max length: 1',
              }),
              Type.Null(),
            ]),
          ),
          blockSpecial: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'Indicates if direct deposit should be blocked when special check types such as Bonus are processed.<br />',
              }),
              Type.Null(),
            ]),
          ),
          isSkipPreNote: Type.Optional(
            Type.Union([
              Type.Boolean({ description: 'Indicates if account will not pre-note.' }),
              Type.Null(),
            ]),
          ),
          nameOnAccount: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "Name on the bank account. Defaults to employee's name. <br  />Max length: 30<br />",
              }),
              Type.Null(),
            ]),
          ),
          preNoteDate: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
              }),
              Type.Null(),
            ]),
          ),
          routingNumber: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'ABA Transit Routing Number, entered without dashes or spaces. <br  />Max length: 9',
              }),
              Type.Null(),
            ]),
          ),
        },
        { additionalProperties: false, description: 'The main Direct Deposit account.' },
      ),
    ),
  },
  { ref: 'directDeposit', additionalProperties: false, description: 'The Direct Deposit model' },
)

export type DirectDeposit = Static<typeof DirectDepositSchema>

export const EarningSchema = Type.Object(
  {
    agency: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Third-party agency associated with earning. Must match Company setup.<br  />Max length: 10',
        }),
        Type.Null(),
      ]),
    ),
    amount: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Value that matches CalculationCode to add to gross wages. For percentage (%), enter whole number (10 = 10%).  <br  />Decimal(12,2)',
        }),
        Type.Null(),
      ]),
    ),
    annualMaximum: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Year to Date dollar amount not to be exceeded for an earning in the calendar year. Used only with company driven maximums. <br  />Decimal(12,2)',
        }),
        Type.Null(),
      ]),
    ),
    calculationCode: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Defines how earnings are calculated. Common values are *% (percentage of gross), flat (flat dollar amount)*. Defaulted to the Company setup calcCode for earning. <br  />Max length: 20',
        }),
        Type.Null(),
      ]),
    ),
    costCenter1: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Cost Center associated with earning. Must match Company setup.<br  /> Max length: 10',
        }),
        Type.Null(),
      ]),
    ),
    costCenter2: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Cost Center associated with earning. Must match Company setup.<br  /> Max length: 10',
        }),
        Type.Null(),
      ]),
    ),
    costCenter3: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Cost Center associated with earning. Must match Company setup.<br  /> Max length: 10',
        }),
        Type.Null(),
      ]),
    ),
    earningCode: Type.Union([
      Type.String({ description: 'Earning code. Must match Company setup. <br  />Max length: 10' }),
      Type.Null(),
    ]),
    effectiveDate: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Date earning is active. Defaulted to run date or check date based on Company setup. Common formats are MM-DD-CCYY, CCYY-MM-DD.',
        }),
        Type.Null(),
      ]),
    ),
    endDate: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Stop date of an earning. Common formats are MM-DD-CCYY, CCYY-MM-DD.',
        }),
        Type.Null(),
      ]),
    ),
    frequency: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Needed if earning is applied differently from the payroll frequency (one time earning for example).<br  /> Max length: 5',
        }),
        Type.Null(),
      ]),
    ),
    goal: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Dollar amount. The employee earning will stop when the goal amount is reached.<br  /> Decimal(12,2)',
        }),
        Type.Null(),
      ]),
    ),
    hoursOrUnits: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'The value is used in conjunction with the Rate field. When entering Group Term Life Insurance (GTL), it should contain the full amount of the group term life insurance policy. <br  /> Decimal(12,2)',
        }),
        Type.Null(),
      ]),
    ),
    isSelfInsured: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Used for ACA. If not entered, defaulted to Company earning setup.',
        }),
        Type.Null(),
      ]),
    ),
    jobCode: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Job code associated with earnings. Must match Company setup.<br  /> Max length: 20',
        }),
        Type.Null(),
      ]),
    ),
    miscellaneousInfo: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Information to print on the check stub if agency is set up for this earning. <br  />Max length: 50',
        }),
        Type.Null(),
      ]),
    ),
    paidTowardsGoal: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'Amount already paid to employee toward goal. <br  /> Decimal(12,2)',
        }),
        Type.Null(),
      ]),
    ),
    payPeriodMaximum: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'Maximum amount of the earning on a single paycheck. <br  /> Decimal(12,2)',
        }),
        Type.Null(),
      ]),
    ),
    payPeriodMinimum: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'Minimum amount of the earning on a single paycheck. <br  /> Decimal(12,2)',
        }),
        Type.Null(),
      ]),
    ),
    rate: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Rate is used in conjunction with the hoursOrUnits field. <br  /> Decimal(12,2)',
        }),
        Type.Null(),
      ]),
    ),
    rateCode: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Rate Code applies to additional pay rates entered for an employee. Must match Company setup. <br  /> Max length: 10',
        }),
        Type.Null(),
      ]),
    ),
    startDate: Type.Union([
      Type.String({
        description:
          'Start date of an earning based on payroll calendar. Common formats are MM-DD-CCYY, CCYY-MM-DD.',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'earning', additionalProperties: false, description: 'The employee earning model' },
)

export type Earning = Static<typeof EarningSchema>

export const EmergencyContactSchema = Type.Object(
  {
    address1: Type.Optional(
      Type.Union([Type.String({ description: '1st address line.' }), Type.Null()]),
    ),
    address2: Type.Optional(
      Type.Union([Type.String({ description: '2nd address line.' }), Type.Null()]),
    ),
    city: Type.Optional(Type.Union([Type.String({ description: 'City.' }), Type.Null()])),
    country: Type.Optional(Type.Union([Type.String({ description: 'County.' }), Type.Null()])),
    county: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Country.  Must be a valid 3 character country code.  Common values are *USA* (United States), *CAN* (Canada).',
        }),
        Type.Null(),
      ]),
    ),
    email: Type.Optional(
      Type.Union([
        Type.String({ description: 'Contact email.  Must be valid email address format.' }),
        Type.Null(),
      ]),
    ),
    firstName: Type.Union([
      Type.String({ description: 'Required. Contact first name. <br  />Max length: 40' }),
      Type.Null(),
    ]),
    homePhone: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Contact Home Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
        }),
        Type.Null(),
      ]),
    ),
    lastName: Type.Union([
      Type.String({ description: 'Required. Contact last name. <br  />Max length: 40' }),
      Type.Null(),
    ]),
    mobilePhone: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Contact Mobile Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
        }),
        Type.Null(),
      ]),
    ),
    notes: Type.Optional(
      Type.Union([Type.String({ description: 'Notes. <br  />Max length: 1000' }), Type.Null()]),
    ),
    pager: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Contact Pager.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
        }),
        Type.Null(),
      ]),
    ),
    primaryPhone: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Required. Contact primary phone type.  Must match Company setup.  Valid  values are H (Home), M (Mobile), P (Pager), W (Work)',
        }),
        Type.Null(),
      ]),
    ),
    priority: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Required. Contact priority. Valid values are *P* (Primary) or *S* (Secondary).',
        }),
        Type.Null(),
      ]),
    ),
    relationship: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Required. Contact relationship.  Must match Company setup.  Common values are Spouse, Mother, Father.',
        }),
        Type.Null(),
      ]),
    ),
    state: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'State or Province.  If U.S. address, must be valid 2 character state code.  Common values are *IL* (Illinois), *CA* (California).',
        }),
        Type.Null(),
      ]),
    ),
    syncEmployeeInfo: Type.Optional(
      Type.Boolean({ description: 'Valid values are *true* or *false*.' }),
    ),
    workExtension: Type.Optional(
      Type.Union([Type.String({ description: 'Work Extension.' }), Type.Null()]),
    ),
    workPhone: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Contact Work Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
        }),
        Type.Null(),
      ]),
    ),
    zip: Type.Optional(
      Type.Union([
        Type.String({ description: 'Postal code.  If U.S. address, must be a valid zip code.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'emergencyContact',
    additionalProperties: false,
    description: 'The emergency contact model',
  },
)

export type EmergencyContact = Static<typeof EmergencyContactSchema>

export const EmployeeSchema = Type.Object(
  {
    additionalDirectDeposit: Type.Optional(
      Type.Array(
        Type.Object(
          {
            accountNumber: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Account number, entered without special characters and spaces. <br  />Max length: 17<br />',
                }),
                Type.Null(),
              ]),
            ),
            accountType: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br   />Max length: 1<br />',
                }),
                Type.Null(),
              ]),
            ),
            amount: Type.Optional(
              Type.Union([
                Type.Number({
                  description:
                    'Amount value to be deposited to the account.<br  />Decimal (12,2)<br />',
                }),
                Type.Null(),
              ]),
            ),
            amountType: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Amount type to indicate the context of the amount. Common values are *F* (FLAT), *F-* (Net Minus), *P* (Percent). <br  /> Max length: 5<br />',
                }),
                Type.Null(),
              ]),
            ),
            blockSpecial: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Indicates if direct deposit should be blocked when special check types such as Bonus are processed.<br />',
                }),
                Type.Null(),
              ]),
            ),
            isSkipPreNote: Type.Optional(
              Type.Union([
                Type.Boolean({ description: 'Indicates if account will not pre-note.<br />' }),
                Type.Null(),
              ]),
            ),
            nameOnAccount: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    "Name on the bank account. Defaults to employee's name. <br  />Max length: 30<br />",
                }),
                Type.Null(),
              ]),
            ),
            preNoteDate: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
                }),
                Type.Null(),
              ]),
            ),
            routingNumber: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'ABA Transit Routing Number, entered without dashes or spaces. <br  />Max length: 9<br />',
                }),
                Type.Null(),
              ]),
            ),
          },
          { additionalProperties: false, description: 'The additional direct deposit model' },
        ),
        {
          maxItems: 19,
          description:
            'Add up to 19 direct deposit accounts in addition to the main direct deposit account. IMPORTANT: A direct deposit update will remove ALL existing main and additional direct deposit information in WebPay and replace with information provided on the request. GET API will not return direct deposit data.',
        },
      ),
    ),
    additionalRate: Type.Optional(
      Type.Array(
        Type.Object(
          {
            changeReason: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Not required. If populated, must match one of the system coded values available in the Additional Rates Change Reason drop down.<br />',
                }),
                Type.Null(),
              ]),
            ),
            costCenter1: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 1 drop down. This cell must be in a text format.<br />',
                }),
                Type.Null(),
              ]),
            ),
            costCenter2: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 2 drop down. This cell must be in a text format.<br />',
                }),
                Type.Null(),
              ]),
            ),
            costCenter3: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 3 drop down. This cell must be in a text format.<br />',
                }),
                Type.Null(),
              ]),
            ),
            effectiveDate: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'Required. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
                }),
                Type.Null(),
              ]),
            ),
            endCheckDate: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Not required. Must match one of the system coded check dates available in the Additional Rates End Check Date drop down. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
                }),
                Type.Null(),
              ]),
            ),
            job: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Not required. If populated, must match one of the system coded values available in the Additional Rates Job drop down.<br />',
                }),
                Type.Null(),
              ]),
            ),
            rate: Type.Optional(
              Type.Union([
                Type.Number({
                  description:
                    'Required. Enter dollar amount that corresponds to the Per selection.<br />',
                }),
                Type.Null(),
              ]),
            ),
            rateCode: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Required. If populated, must match one of the system coded values available in the Additional Rates Rate Code drop down.<br />',
                }),
                Type.Null(),
              ]),
            ),
            rateNotes: Type.Optional(
              Type.Union([
                Type.String({ description: 'Not required.<br  />Max length: 4000<br />' }),
                Type.Null(),
              ]),
            ),
            ratePer: Type.Optional(
              Type.Union([
                Type.String({ description: 'Required. Valid values are HOUR or WEEK.<br />' }),
                Type.Null(),
              ]),
            ),
            shift: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Not required. If populated, must match one of the system coded values available in the Additional Rates Shift drop down.<br />',
                }),
                Type.Null(),
              ]),
            ),
          },
          { additionalProperties: false, description: 'The additional pay rate model' },
        ),
        { description: 'Add Additional Rates.' },
      ),
    ),
    benefitSetup: Type.Optional(
      Type.Object(
        {
          benefitClass: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Benefit Class code. Values are configured in Web Pay Company > Setup > Benefits > Classes.<br  />Max length: 30',
              }),
              Type.Null(),
            ]),
          ),
          benefitClassEffectiveDate: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Date when Benefit Class takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
              }),
              Type.Null(),
            ]),
          ),
          benefitSalary: Type.Optional(
            Type.Union([
              Type.Number({
                description: 'Salary used to configure benefits.<br  />Decimal(12,2)',
              }),
              Type.Null(),
            ]),
          ),
          benefitSalaryEffectiveDate: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Date when Benefit Salary takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
              }),
              Type.Null(),
            ]),
          ),
          doNotApplyAdministrativePeriod: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'Applicable only for HR Enhanced clients and Benefit Classes with ACA Employment Type of Full Time.',
              }),
              Type.Null(),
            ]),
          ),
          isMeasureAcaEligibility: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'Only valid for HR Enhanced clients and Benefit Classes that are ACA Employment Type of Full Time.',
              }),
              Type.Null(),
            ]),
          ),
        },
        {
          additionalProperties: false,
          description:
            ' Add or update setup values used for employee benefits integration, insurance plan settings, and ACA reporting.',
        },
      ),
    ),
    birthDate: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Employee birthdate. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
        }),
        Type.Null(),
      ]),
    ),
    coEmpCode: Type.Optional(
      Type.Union([
        Type.String({ description: 'Unique idenifier for SSO.<br  />Max length: 20' }),
        Type.Null(),
      ]),
    ),
    companyFEIN: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Company FEIN as defined in Web Pay, applicable with GET requests only.<br  /> Max length: 20',
        }),
        Type.Null(),
      ]),
    ),
    companyName: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Company name as defined in Web Pay, applicable with GET requests only.<br  /> Max length: 50',
        }),
        Type.Null(),
      ]),
    ),
    currency: Type.Optional(
      Type.Union([
        Type.String({ description: 'Employee is paid in this currency. <br  />Max length: 30' }),
        Type.Null(),
      ]),
    ),
    customBooleanFields: Type.Optional(
      Type.Array(
        Type.Object(
          {
            category: Type.Literal('PayrollAndHR', {
              description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
            }),
            label: Type.Union([
              Type.String({
                description:
                  'The custom field label whose value is to be added/updated. Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
              }),
              Type.Null(),
            ]),
            value: Type.Union([
              Type.Boolean({ description: 'The custom boolean field value.' }),
              Type.Null(),
            ]),
          },
          { additionalProperties: false, description: '' },
        ),
        { maxItems: 8, description: 'Up to 8 custom fields of boolean (checkbox) type value.' },
      ),
    ),
    customDateFields: Type.Optional(
      Type.Array(
        Type.Object(
          {
            category: Type.Literal('PayrollAndHR', {
              description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
            }),
            label: Type.Union([
              Type.String({
                description:
                  'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
              }),
              Type.Null(),
            ]),
            value: Type.Union([
              Type.String({
                description:
                  'The custom date field value.  Common formats include MM-DD-CCYY, CCYY-MM-DD.',
              }),
              Type.Null(),
            ]),
          },
          { additionalProperties: false, description: '' },
        ),
        { maxItems: 8, description: 'Up to 8 custom fields of the date type value.' },
      ),
    ),
    customDropDownFields: Type.Optional(
      Type.Array(
        Type.Object(
          {
            category: Type.Literal('PayrollAndHR', {
              description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
            }),
            label: Type.Union([
              Type.String({
                description:
                  'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
              }),
              Type.Null(),
            ]),
            value: Type.Union([
              Type.String({
                description:
                  'The custom dropdown field value.  Values are configured in Web Pay Company > Setup > List Values > Lookup Values > Custom Fields: PayrollAndHR.  Max length: 10.',
              }),
              Type.Null(),
            ]),
          },
          { additionalProperties: false, description: '' },
        ),
        { maxItems: 8, description: 'Up to 8 custom fields of the dropdown type value.' },
      ),
    ),
    customNumberFields: Type.Optional(
      Type.Array(
        Type.Object(
          {
            category: Type.Literal('PayrollAndHR', {
              description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
            }),
            label: Type.Union([
              Type.String({
                description:
                  'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
              }),
              Type.Null(),
            ]),
            value: Type.Union([
              Type.Number({ description: 'The custom number field value.  Decimal (18,6).' }),
              Type.Null(),
            ]),
          },
          { additionalProperties: false, description: '' },
        ),
        { maxItems: 8, description: 'Up to 8 custom fields of numeric type value.' },
      ),
    ),
    customTextFields: Type.Optional(
      Type.Array(
        Type.Object(
          {
            category: Type.Literal('PayrollAndHR', {
              description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
            }),
            label: Type.Union([
              Type.String({
                description:
                  'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
              }),
              Type.Null(),
            ]),
            value: Type.Union([
              Type.String({ description: 'The custom text field value.  Max length: 255.' }),
              Type.Null(),
            ]),
          },
          { additionalProperties: false, description: '' },
        ),
        { maxItems: 8, description: 'Up to 8 custom fields of text type value.' },
      ),
    ),
    departmentPosition: Type.Optional(
      Type.Object(
        {
          changeReason: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Employee department/position change reason. Must match Company setup. <br  />Max length: 15',
              }),
              Type.Null(),
            ]),
          ),
          clockBadgeNumber: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Employee clock badge number. Defaults to employeeId. <br  />Max length: 10',
              }),
              Type.Null(),
            ]),
          ),
          costCenter1: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
              }),
              Type.Null(),
            ]),
          ),
          costCenter2: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
              }),
              Type.Null(),
            ]),
          ),
          costCenter3: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
              }),
              Type.Null(),
            ]),
          ),
          effectiveDate: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The date the position takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
              }),
              Type.Null(),
            ]),
          ),
          employeeType: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Employee current employment type. Common values *RFT (Regular Full Time), RPT (Regular Part Time), SNL (Seasonal), TFT (Temporary Full Time), TPT (Temporary Part Time)*. <br  />Max length: 10',
              }),
              Type.Null(),
            ]),
          ),
          equalEmploymentOpportunityClass: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Values are configured in Company > Setup > HR > EEO Classes.<br  /> Max length: 10',
              }),
              Type.Null(),
            ]),
          ),
          isMinimumWageExempt: Type.Optional(
            Type.Union([
              Type.Boolean({ description: 'Indicates if employee is exempt from minimum wage.' }),
              Type.Null(),
            ]),
          ),
          isOvertimeExempt: Type.Optional(
            Type.Union([
              Type.Boolean({ description: 'Indicates if employee is exempt from overtime.' }),
              Type.Null(),
            ]),
          ),
          isSupervisorReviewer: Type.Optional(
            Type.Union([
              Type.Boolean({ description: 'Indicates if employee is a supervisor or reviewer.' }),
              Type.Null(),
            ]),
          ),
          isUnionDuesCollected: Type.Optional(
            Type.Union([
              Type.Boolean({ description: 'Indicates if union dues are collected.' }),
              Type.Null(),
            ]),
          ),
          isUnionInitiationCollected: Type.Optional(
            Type.Union([
              Type.Boolean({ description: 'Indicates if initiations fees are collected.' }),
              Type.Null(),
            ]),
          ),
          jobTitle: Type.Optional(
            Type.Union([
              Type.String({ description: 'Employee current job title. <br  />Max length: 50' }),
              Type.Null(),
            ]),
          ),
          payGroup: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Employee pay group. Must match Company setup. <br  /> Max length: 20',
              }),
              Type.Null(),
            ]),
          ),
          positionCode: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Employee position code. Must match Company setup.<br  />Max length: 20',
              }),
              Type.Null(),
            ]),
          ),
          reviewerCompanyNumber: Type.Optional(
            Type.Union([
              Type.String({ description: 'Company number of reviewer.<br />Max length: 9' }),
              Type.Null(),
            ]),
          ),
          reviewerEmployeeId: Type.Optional(
            Type.Union([
              Type.String({ description: 'Employee id of the reviewer.<br />Max length: 10' }),
              Type.Null(),
            ]),
          ),
          shift: Type.Optional(
            Type.Union([
              Type.String({ description: 'Employee work shift.<br  />Max length: 255' }),
              Type.Null(),
            ]),
          ),
          supervisorCompanyNumber: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "Supervisor's company number. Defaults to employee company number.<br  />Max length: 9",
              }),
              Type.Null(),
            ]),
          ),
          supervisorEmployeeId: Type.Optional(
            Type.Union([
              Type.String({ description: 'EmployeeId of the supervisor. <br  />Max length: 10' }),
              Type.Null(),
            ]),
          ),
          tipped: Type.Optional(
            Type.Union([
              Type.String({ description: 'Indicates if employee receives tips.' }),
              Type.Null(),
            ]),
          ),
          unionAffiliationDate: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Employee union affiliation effective date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
              }),
              Type.Null(),
            ]),
          ),
          unionCode: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Employee union code. Must match Company setup. <br  />Max length: 10',
              }),
              Type.Null(),
            ]),
          ),
          unionPosition: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Employee union position. Must match Company setup. <br  />Max length: 30',
              }),
              Type.Null(),
            ]),
          ),
          workersCompensation: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Employee worker compensation code. Must match Company setup.<br  /> Max length: 10',
              }),
              Type.Null(),
            ]),
          ),
        },
        {
          additionalProperties: false,
          description:
            'Add or update home department cost center, position, supervisor, reviewer, employment type, EEO class, pay settings, and union information.',
        },
      ),
    ),
    disabilityDescription: Type.Optional(
      Type.Union([
        Type.String({ description: 'Indicates if employee has disability status.' }),
        Type.Null(),
      ]),
    ),
    emergencyContacts: Type.Optional(
      Type.Array(
        Type.Object(
          {
            address1: Type.Optional(
              Type.Union([Type.String({ description: '1st address line.' }), Type.Null()]),
            ),
            address2: Type.Optional(
              Type.Union([Type.String({ description: '2nd address line.' }), Type.Null()]),
            ),
            city: Type.Optional(Type.Union([Type.String({ description: 'City.' }), Type.Null()])),
            country: Type.Optional(
              Type.Union([Type.String({ description: 'County.' }), Type.Null()]),
            ),
            county: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Country.  Must be a valid 3 character country code.  Common values are *USA* (United States), *CAN* (Canada).',
                }),
                Type.Null(),
              ]),
            ),
            email: Type.Optional(
              Type.Union([
                Type.String({ description: 'Contact email.  Must be valid email address format.' }),
                Type.Null(),
              ]),
            ),
            firstName: Type.Union([
              Type.String({ description: 'Required. Contact first name. <br  />Max length: 40' }),
              Type.Null(),
            ]),
            homePhone: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Contact Home Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
                }),
                Type.Null(),
              ]),
            ),
            lastName: Type.Union([
              Type.String({ description: 'Required. Contact last name. <br  />Max length: 40' }),
              Type.Null(),
            ]),
            mobilePhone: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Contact Mobile Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
                }),
                Type.Null(),
              ]),
            ),
            notes: Type.Optional(
              Type.Union([
                Type.String({ description: 'Notes. <br  />Max length: 1000' }),
                Type.Null(),
              ]),
            ),
            pager: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Contact Pager.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
                }),
                Type.Null(),
              ]),
            ),
            primaryPhone: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Required. Contact primary phone type.  Must match Company setup.  Valid  values are H (Home), M (Mobile), P (Pager), W (Work)',
                }),
                Type.Null(),
              ]),
            ),
            priority: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Required. Contact priority. Valid values are *P* (Primary) or *S* (Secondary).',
                }),
                Type.Null(),
              ]),
            ),
            relationship: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Required. Contact relationship.  Must match Company setup.  Common values are Spouse, Mother, Father.',
                }),
                Type.Null(),
              ]),
            ),
            state: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'State or Province.  If U.S. address, must be valid 2 character state code.  Common values are *IL* (Illinois), *CA* (California).',
                }),
                Type.Null(),
              ]),
            ),
            syncEmployeeInfo: Type.Optional(
              Type.Boolean({ description: 'Valid values are *true* or *false*.' }),
            ),
            workExtension: Type.Optional(
              Type.Union([Type.String({ description: 'Work Extension.' }), Type.Null()]),
            ),
            workPhone: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Contact Work Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
                }),
                Type.Null(),
              ]),
            ),
            zip: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'Postal code.  If U.S. address, must be a valid zip code.',
                }),
                Type.Null(),
              ]),
            ),
          },
          { additionalProperties: false, description: 'The emergency contact model' },
        ),
        { description: 'Add or update Emergency Contacts.' },
      ),
    ),
    employeeId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Leave blank to have Web Pay automatically assign the next available employee ID.<br  />Max length: 9',
        }),
        Type.Null(),
      ]),
    ),
    ethnicity: Type.Optional(
      Type.Union([
        Type.String({ description: 'Employee ethnicity.<br  /> Max length: 10' }),
        Type.Null(),
      ]),
    ),
    federalTax: Type.Optional(
      Type.Object(
        {
          amount: Type.Optional(
            Type.Union([
              Type.Number({ description: 'Tax amount. <br  />Decimal (12,2)' }),
              Type.Null(),
            ]),
          ),
          deductionsAmount: Type.Optional(
            Type.Number({
              description:
                'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
            }),
          ),
          dependentsAmount: Type.Optional(
            Type.Number({
              description:
                'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
            }),
          ),
          exemptions: Type.Optional(
            Type.Union([
              Type.Number({ description: 'Federal tax exemptions value. <br  />Decimal (12,2)' }),
              Type.Null(),
            ]),
          ),
          filingStatus: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Employee federal filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
              }),
              Type.Null(),
            ]),
          ),
          higherRate: Type.Optional(
            Type.Boolean({
              description:
                'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
            }),
          ),
          otherIncomeAmount: Type.Optional(
            Type.Number({
              description:
                'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
            }),
          ),
          percentage: Type.Optional(
            Type.Union([
              Type.Number({ description: 'Tax percentage. <br  />Decimal (12,2)' }),
              Type.Null(),
            ]),
          ),
          taxCalculationCode: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
              }),
              Type.Null(),
            ]),
          ),
          w4FormYear: Type.Optional(
            Type.Integer({ description: 'The federal W4 form year <br  />Integer' }),
          ),
        },
        {
          additionalProperties: false,
          description:
            'Add or update federal tax amount type (taxCalculationCode), amount or percentage, filing status, and exemptions.',
        },
      ),
    ),
    firstName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Employee first name. <br  />Max length: 40' }),
        Type.Null(),
      ]),
    ),
    gender: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Employee gender. Common values *M* (Male), *F* (Female). <br  />Max length: 1',
        }),
        Type.Null(),
      ]),
    ),
    homeAddress: Type.Optional(
      Type.Object(
        {
          address1: Type.Optional(
            Type.Union([
              Type.String({ description: '1st address line.<br  /> Max length: 40' }),
              Type.Null(),
            ]),
          ),
          address2: Type.Optional(
            Type.Union([
              Type.String({ description: '2nd address line. <br  /> Max length: 40' }),
              Type.Null(),
            ]),
          ),
          city: Type.Optional(
            Type.Union([Type.String({ description: 'City.<br  /> Max length: 40' }), Type.Null()]),
          ),
          country: Type.Optional(
            Type.Union([
              Type.String({ description: 'Country.<br  /> Max length: 30' }),
              Type.Null(),
            ]),
          ),
          county: Type.Optional(
            Type.Union([
              Type.String({ description: 'County.<br  /> Max length: 30' }),
              Type.Null(),
            ]),
          ),
          emailAddress: Type.Optional(
            Type.Union([Type.String({ description: 'Email. <br  />Max length: 50' }), Type.Null()]),
          ),
          mobilePhone: Type.Optional(
            Type.Union([
              Type.String({ description: 'Mobile phone number.<br  /> Max length: 20' }),
              Type.Null(),
            ]),
          ),
          phone: Type.Optional(
            Type.Union([
              Type.String({ description: 'Phone number.<br  /> Max length: 20' }),
              Type.Null(),
            ]),
          ),
          postalCode: Type.Optional(
            Type.Union([
              Type.String({ description: 'Postal code.<br  /> Max length: 10' }),
              Type.Null(),
            ]),
          ),
          state: Type.Optional(
            Type.Union([
              Type.String({ description: 'State or province.<br  /> Max length: 2' }),
              Type.Null(),
            ]),
          ),
        },
        {
          additionalProperties: false,
          description:
            "Add or update employee's home address, personal phone numbers, and personal email.",
        },
      ),
    ),
    isHighlyCompensated: Type.Optional(
      Type.Boolean({
        description: 'Indicates if employee meets the highly compensated employee criteria.',
      }),
    ),
    isSmoker: Type.Optional(Type.Boolean({ description: 'Indicates if employee is a smoker.' })),
    lastName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Employee last name. <br  />Max length: 40' }),
        Type.Null(),
      ]),
    ),
    localTax: Type.Optional(
      Type.Array(
        Type.Object(
          {
            exemptions: Type.Optional(
              Type.Union([
                Type.Number({ description: 'Local tax exemptions value.<br  />Decimal (12,2)' }),
                Type.Null(),
              ]),
            ),
            exemptions2: Type.Optional(
              Type.Union([
                Type.Number({ description: 'Local tax exemptions 2 value.<br  />Decimal (12,2)' }),
                Type.Null(),
              ]),
            ),
            filingStatus: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Employee local tax filing status. Must match specific local tax setup. <br  /> Max length: 50',
                }),
                Type.Null(),
              ]),
            ),
            residentPSD: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Resident PSD (political subdivision code) applicable in PA. Must match Company setup.<br  /> Max length: 9',
                }),
                Type.Null(),
              ]),
            ),
            taxCode: Type.Optional(
              Type.Union([
                Type.String({ description: 'Local tax code.<br  />Max length: 50' }),
                Type.Null(),
              ]),
            ),
            workPSD: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'Work location PSD. Must match Company setup. <br  /> Max length: 9',
                }),
                Type.Null(),
              ]),
            ),
          },
          { additionalProperties: false, description: 'The Local Tax model' },
        ),
        {
          maxItems: 5,
          description:
            'Add, update, or delete local tax code, filing status, and exemptions including  PA-PSD taxes.',
        },
      ),
    ),
    mainDirectDeposit: Type.Optional(
      Type.Object(
        {
          accountNumber: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Account number, entered without special characters and spaces. <br  />Max length: 17',
              }),
              Type.Null(),
            ]),
          ),
          accountType: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br   />Max length: 1',
              }),
              Type.Null(),
            ]),
          ),
          blockSpecial: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'Indicates if direct deposit should be blocked when special check types such as Bonus are processed.<br />',
              }),
              Type.Null(),
            ]),
          ),
          isSkipPreNote: Type.Optional(
            Type.Union([
              Type.Boolean({ description: 'Indicates if account will not pre-note.' }),
              Type.Null(),
            ]),
          ),
          nameOnAccount: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "Name on the bank account. Defaults to employee's name. <br  />Max length: 30<br />",
              }),
              Type.Null(),
            ]),
          ),
          preNoteDate: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
              }),
              Type.Null(),
            ]),
          ),
          routingNumber: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'ABA Transit Routing Number, entered without dashes or spaces. <br  />Max length: 9',
              }),
              Type.Null(),
            ]),
          ),
        },
        {
          additionalProperties: false,
          description:
            'Add the main direct deposit account. After deposits are made to any additional direct deposit accounts, the remaining net check is deposited in the main direct deposit account. IMPORTANT: A direct deposit update will remove ALL existing main and additional direct deposit information in WebPay and replace with what is provided on the request. GET API will not return direct deposit data.',
        },
      ),
    ),
    maritalStatus: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Employee marital status. Common values *D (Divorced), M (Married), S (Single), W (Widowed)*. <br  />Max length: 10',
        }),
        Type.Null(),
      ]),
    ),
    middleName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Employee middle name.<br  /> Max length: 20' }),
        Type.Null(),
      ]),
    ),
    nonPrimaryStateTax: Type.Optional(
      Type.Object(
        {
          amount: Type.Optional(
            Type.Union([
              Type.Number({ description: 'State tax code.<br  /> Max length: 50' }),
              Type.Null(),
            ]),
          ),
          deductionsAmount: Type.Optional(
            Type.Number({
              description:
                'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
            }),
          ),
          dependentsAmount: Type.Optional(
            Type.Number({
              description:
                'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
            }),
          ),
          exemptions: Type.Optional(
            Type.Union([
              Type.Number({ description: 'State tax exemptions value.<br  />Decimal (12,2)' }),
              Type.Null(),
            ]),
          ),
          exemptions2: Type.Optional(
            Type.Union([
              Type.Number({ description: 'State tax exemptions 2 value.<br  />Decimal (12,2)' }),
              Type.Null(),
            ]),
          ),
          filingStatus: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
              }),
              Type.Null(),
            ]),
          ),
          higherRate: Type.Optional(
            Type.Boolean({
              description:
                'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
            }),
          ),
          otherIncomeAmount: Type.Optional(
            Type.Number({
              description:
                'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
            }),
          ),
          percentage: Type.Optional(
            Type.Union([
              Type.Number({ description: 'State Tax percentage. <br  />Decimal (12,2)' }),
              Type.Null(),
            ]),
          ),
          reciprocityCode: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Non-primary state tax reciprocity code.<br  /> Max length: 50',
              }),
              Type.Null(),
            ]),
          ),
          specialCheckCalc: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br  />Max length: 10',
              }),
              Type.Null(),
            ]),
          ),
          taxCalculationCode: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
              }),
              Type.Null(),
            ]),
          ),
          taxCode: Type.Optional(
            Type.Union([
              Type.String({ description: 'State tax code.<br  /> Max length: 50' }),
              Type.Null(),
            ]),
          ),
          w4FormYear: Type.Optional(
            Type.Integer({ description: 'The state W4 form year <br  />Integer' }),
          ),
        },
        {
          additionalProperties: false,
          description:
            'Add or update non-primary state tax code, amount type (taxCalculationCode), amount or percentage, filing status, exemptions, supplemental check (specialCheckCalc), and reciprocity code information.',
        },
      ),
    ),
    ownerPercent: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            "Percentage of employee's ownership in the company, entered as a whole number. <br  /> Decimal (12,2)",
        }),
        Type.Null(),
      ]),
    ),
    preferredName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Employee preferred display name.<br  /> Max length: 20' }),
        Type.Null(),
      ]),
    ),
    primaryPayRate: Type.Optional(
      Type.Object(
        {
          annualSalary: Type.Optional(
            Type.Union([
              Type.Number({ description: 'Employee annual salary.<br />Decimal (12,6)' }),
              Type.Null(),
            ]),
          ),
          baseRate: Type.Optional(
            Type.Union([
              Type.Number({
                description: 'Employee base rate, used for Hourly employees. <br  />Decimal (12,6)',
              }),
              Type.Null(),
            ]),
          ),
          beginCheckDate: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The date of the first check on which the new pay rate will appear. This value is only applicable when updating an existing employee. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
              }),
              Type.Null(),
            ]),
          ),
          changeReason: Type.Optional(
            Type.Union([
              Type.String({ description: 'Pay rate change reason.<br  /> Max length: 30' }),
              Type.Null(),
            ]),
          ),
          defaultHours: Type.Optional(
            Type.Union([
              Type.Number({
                description:
                  'Employee default hours consistently worked. If autoPayType is set to D, employee will be paid hourly base rate for the defaultHours. <br  />Decimal (12,2)',
              }),
              Type.Null(),
            ]),
          ),
          effectiveDate: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "The date the employee's pay rate takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.",
              }),
              Type.Null(),
            ]),
          ),
          isAutoPay: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'If set to *True*, employee will be paid automatically using deafultHours.',
              }),
              Type.Null(),
            ]),
          ),
          payFrequency: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Employee current pay frequency. Common values are *A (Annual), B (Bi-Weekly), D (Daily), M (Monthly), S (Semi-Monthly), Q (Quarterly), W (Weekly)*. <br  />Max length: 5',
              }),
              Type.Null(),
            ]),
          ),
          payGrade: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Employee pay grade. Must match Company setup. <br  /> Max length: 10',
              }),
              Type.Null(),
            ]),
          ),
          payRateNote: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Pay rate notes regarding employee.<br  /> Max length: 250',
              }),
              Type.Null(),
            ]),
          ),
          payType: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Employee pay type (rate code). Valid values are *Hourly* or *Salary*. <br  />Max length: 10',
              }),
              Type.Null(),
            ]),
          ),
          ratePer: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Employee base rate frequency used with payType Hourly. Common values are *Hour, Week*. Default is Hour. <br  />Max length: 10',
              }),
              Type.Null(),
            ]),
          ),
          salary: Type.Optional(
            Type.Union([
              Type.Number({
                description:
                  'Employee gross salary per pay period used with payType Salary.<br  />Decimal (12,6)',
              }),
              Type.Null(),
            ]),
          ),
        },
        {
          additionalProperties: false,
          description:
            'Add or update hourly or salary pay rate, effective date, and pay frequency.',
        },
      ),
    ),
    primaryStateTax: Type.Optional(
      Type.Object(
        {
          amount: Type.Optional(
            Type.Union([
              Type.Number({ description: 'State tax code.<br  /> Max length: 50' }),
              Type.Null(),
            ]),
          ),
          deductionsAmount: Type.Optional(
            Type.Number({
              description:
                'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
            }),
          ),
          dependentsAmount: Type.Optional(
            Type.Number({
              description:
                'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
            }),
          ),
          exemptions: Type.Optional(
            Type.Union([
              Type.Number({ description: 'State tax exemptions value.<br  />Decimal (12,2)' }),
              Type.Null(),
            ]),
          ),
          exemptions2: Type.Optional(
            Type.Union([
              Type.Number({ description: 'State tax exemptions 2 value.<br  />Decimal (12,2)' }),
              Type.Null(),
            ]),
          ),
          filingStatus: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
              }),
              Type.Null(),
            ]),
          ),
          higherRate: Type.Optional(
            Type.Boolean({
              description:
                'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
            }),
          ),
          otherIncomeAmount: Type.Optional(
            Type.Number({
              description:
                'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
            }),
          ),
          percentage: Type.Optional(
            Type.Union([
              Type.Number({ description: 'State Tax percentage. <br  />Decimal (12,2)' }),
              Type.Null(),
            ]),
          ),
          specialCheckCalc: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br  />Max length: 10',
              }),
              Type.Null(),
            ]),
          ),
          taxCalculationCode: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
              }),
              Type.Null(),
            ]),
          ),
          taxCode: Type.Optional(
            Type.Union([
              Type.String({ description: 'State tax code.<br  /> Max length: 50' }),
              Type.Null(),
            ]),
          ),
          w4FormYear: Type.Optional(
            Type.Integer({ description: 'The state W4 form year <br  />Integer' }),
          ),
        },
        {
          additionalProperties: false,
          description:
            'Add or update primary state tax code, amount type (taxCalculationCode), amount or percentage, filing status, exemptions, and supplemental check (specialCheckCalc) information. Only one primary state is allowed. Sending an updated primary state will replace the current primary state.',
        },
      ),
    ),
    priorLastName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Prior last name if applicable.<br  />Max length: 40' }),
        Type.Null(),
      ]),
    ),
    salutation: Type.Optional(
      Type.Union([
        Type.String({ description: 'Employee preferred salutation. <br  />Max length: 10' }),
        Type.Null(),
      ]),
    ),
    ssn: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Employee social security number. Leave it blank if valid social security number not available. <br  />Max length: 11',
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(
      Type.Object(
        {
          adjustedSeniorityDate: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Adjusted seniority date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
              }),
              Type.Null(),
            ]),
          ),
          changeReason: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Employee status change reason. Must match Company setup.<br  /> Max length: 15',
              }),
              Type.Null(),
            ]),
          ),
          effectiveDate: Type.Optional(
            Type.Union([
              Type.String({ description: 'Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.' }),
              Type.Null(),
            ]),
          ),
          employeeStatus: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Employee current work status. Common values are *A* (Active), *L* (Leave of Absence), *T* (Terminated). <br  />Max length: 20',
              }),
              Type.Null(),
            ]),
          ),
          hireDate: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Employee hired date. Updates to hire date are not allowed and will be ignored. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
              }),
              Type.Null(),
            ]),
          ),
          isEligibleForRehire: Type.Optional(
            Type.Union([
              Type.Boolean({ description: 'Indicates if employee eligible for rehire.' }),
              Type.Null(),
            ]),
          ),
          reHireDate: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Rehire date if employee is rehired.  Updates to re-hire date are not allowed and will be ignored. Common formats are *MM-DD-CCYY, CCYY-MM-DD*.',
              }),
              Type.Null(),
            ]),
          ),
          statusType: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The Status Type associated with the Employee Status code. Each Employee Status  code for a company is assigned to one of the Status Type values of  A (Active), L (Leave of Absence), T (Terminated).',
              }),
              Type.Null(),
            ]),
          ),
          terminationDate: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Employee termination date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
              }),
              Type.Null(),
            ]),
          ),
        },
        {
          additionalProperties: false,
          description:
            'Add or update employee status, change reason, effective date, and adjusted seniority date. Note that companies that are still in Implementation cannot hire future employees.',
        },
      ),
    ),
    suffix: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Employee name suffix. Common values are *Jr, Sr, II*.<br  />Max length: 30',
        }),
        Type.Null(),
      ]),
    ),
    taxSetup: Type.Optional(
      Type.Object(
        {
          fitwExemptNotes: Type.Optional(
            Type.Union([
              Type.String({ description: 'Notes for FITW exemption.<br  /> Max length: 250' }),
              Type.Null(),
            ]),
          ),
          fitwExemptReason: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Reason code for FITW exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
              }),
              Type.Null(),
            ]),
          ),
          futaExemptNotes: Type.Optional(
            Type.Union([
              Type.String({ description: 'Notes for FUTA exemption.<br  /> Max length: 250' }),
              Type.Null(),
            ]),
          ),
          futaExemptReason: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Reason code for FUTA exemption. Common values are *501* (5019c)(3) Organization), *IC* (Independent Contractor).<br  /> Max length: 30',
              }),
              Type.Null(),
            ]),
          ),
          isEmployee943: Type.Optional(
            Type.Boolean({ description: 'Indicates if employee in agriculture or farming.' }),
          ),
          isPension: Type.Optional(
            Type.Boolean({ description: 'Indicates if employee is eligible for pension.' }),
          ),
          isStatutory: Type.Optional(
            Type.Boolean({ description: 'Indicates if employee is statutory.' }),
          ),
          medExemptNotes: Type.Optional(
            Type.Union([
              Type.String({ description: 'Notes for Medicare exemption.<br  /> Max length: 250' }),
              Type.Null(),
            ]),
          ),
          medExemptReason: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Reason code for Medicare exemption. Common values are *501* (5019c)(3) Organization), *IC* (Independent Contractor).<br  /> Max length: 30',
              }),
              Type.Null(),
            ]),
          ),
          sitwExemptNotes: Type.Optional(
            Type.Union([
              Type.String({ description: 'Notes for SITW exemption.<br  /> Max length: 250' }),
              Type.Null(),
            ]),
          ),
          sitwExemptReason: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Reason code for SITW exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
              }),
              Type.Null(),
            ]),
          ),
          ssExemptNotes: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Notes for Social Security exemption.<br  /> Max length: 250',
              }),
              Type.Null(),
            ]),
          ),
          ssExemptReason: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Reason code for Social Security exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
              }),
              Type.Null(),
            ]),
          ),
          suiExemptNotes: Type.Optional(
            Type.Union([
              Type.String({ description: 'Notes for SUI exemption.<br  /> Max length: 250' }),
              Type.Null(),
            ]),
          ),
          suiExemptReason: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Reason code for SUI exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
              }),
              Type.Null(),
            ]),
          ),
          suiState: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Employee SUI (State Unemployment Insurance) state. <br  />Max length: 2',
              }),
              Type.Null(),
            ]),
          ),
          taxDistributionCode1099R: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Employee 1099R distribution code. Common values are *7* (Normal Distribution), *F* (Charitable Gift Annuity). <br  />Max length: 1',
              }),
              Type.Null(),
            ]),
          ),
          taxForm: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Employee tax form for reporting income. Valid values are *W2, 1099M, 1099R*. Default is W2. <br  />Max length: 15',
              }),
              Type.Null(),
            ]),
          ),
        },
        {
          additionalProperties: false,
          description:
            'Add tax form, 1099 exempt reasons and notes, and 943 agricultural employee information. Once the employee receives wages, this information cannot be updated. Add or update SUI tax state, retirement plan, and statutory information.',
        },
      ),
    ),
    veteranDescription: Type.Optional(
      Type.Union([
        Type.String({ description: 'Indicates if employee is a veteran.' }),
        Type.Null(),
      ]),
    ),
    webTime: Type.Optional(
      Type.Object(
        {
          badgeNumber: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Badge number usually issued for time and attendance system use. <br  />Max length: 50',
              }),
              Type.Null(),
            ]),
          ),
          chargeRate: Type.Optional(
            Type.Union([
              Type.Number({
                description:
                  'Rate to be charged to third party for time worked by the employee. It is most commonly referenced in the Cost Center Charge, Cost Center Charge vs. Cost Reports, and the Customer Invoice time and attendance reports. <br  />Decimal (12,2)',
              }),
              Type.Null(),
            ]),
          ),
          isTimeLaborEnabled: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'If set to true, changes to employee data will be reflected in Web Time.',
              }),
              Type.Null(),
            ]),
          ),
        },
        {
          additionalProperties: false,
          description:
            'Add or update Web Time badge number and charge rate and synchronize Web Pay and Web Time employee data.',
        },
      ),
    ),
    workAddress: Type.Optional(
      Type.Object(
        {
          address1: Type.Optional(
            Type.Union([
              Type.String({ description: '1st address line.<br  /> Max length: 40' }),
              Type.Null(),
            ]),
          ),
          address2: Type.Optional(
            Type.Union([
              Type.String({ description: '2nd address line. <br  /> Max length: 40' }),
              Type.Null(),
            ]),
          ),
          city: Type.Optional(
            Type.Union([Type.String({ description: 'City.<br  /> Max length: 40' }), Type.Null()]),
          ),
          country: Type.Optional(
            Type.Union([
              Type.String({ description: 'Country.<br  /> Max length: 30' }),
              Type.Null(),
            ]),
          ),
          county: Type.Optional(
            Type.Union([
              Type.String({ description: 'County.<br  /> Max length: 30' }),
              Type.Null(),
            ]),
          ),
          emailAddress: Type.Optional(
            Type.Union([Type.String({ description: 'Email. <br  />Max length: 50' }), Type.Null()]),
          ),
          location: Type.Optional(
            Type.Union([
              Type.String({ description: 'Work Location name. <br />Max length: 50' }),
              Type.Null(),
            ]),
          ),
          mailStop: Type.Optional(
            Type.Union([
              Type.String({ description: 'Employee mail stop.<br  /> Max length: 10' }),
              Type.Null(),
            ]),
          ),
          mobilePhone: Type.Optional(
            Type.Union([
              Type.String({ description: 'Mobile phone number.<br  /> Max length: 20' }),
              Type.Null(),
            ]),
          ),
          pager: Type.Optional(
            Type.Union([
              Type.String({ description: 'Employee pager number.<br  /> Max length: 20' }),
              Type.Null(),
            ]),
          ),
          phone: Type.Optional(
            Type.Union([
              Type.String({ description: 'Phone number.<br  /> Max length: 20' }),
              Type.Null(),
            ]),
          ),
          phoneExtension: Type.Optional(
            Type.Union([
              Type.String({ description: 'Phone number extension.<br  /> Max length: 10' }),
              Type.Null(),
            ]),
          ),
          postalCode: Type.Optional(
            Type.Union([
              Type.String({ description: 'Postal code.<br  /> Max length: 10' }),
              Type.Null(),
            ]),
          ),
          state: Type.Optional(
            Type.Union([
              Type.String({ description: 'State or province.<br  /> Max length: 2' }),
              Type.Null(),
            ]),
          ),
        },
        {
          additionalProperties: false,
          description:
            "Add or update employee's work address, phone numbers, and email. Work Location drop down field is not included.",
        },
      ),
    ),
    workEligibility: Type.Optional(
      Type.Object(
        {
          alienOrAdmissionDocumentNumber: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "Employee USCIS or Admission Number. <br  /> Must be 7-10 characters and may begin with an 'A'",
              }),
              Type.Null(),
            ]),
          ),
          attestedDate: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The date the I-9 Verification form was attested by Employer or Authorized representative. Common formats are *MM-DD-CCYY, CCYY-MM-DD*.',
              }),
              Type.Null(),
            ]),
          ),
          countryOfIssuance: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'If Foreign Passport number is provided, provide its country of issuance. Must match Paylocity setup.<br  /> Max length: 30',
              }),
              Type.Null(),
            ]),
          ),
          foreignPassportNumber: Type.Optional(
            Type.Union([
              Type.String({ description: 'Foreign Passport Number.<br  /> Max length: 50' }),
              Type.Null(),
            ]),
          ),
          i94AdmissionNumber: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Form I-94 admission number.<br  /> Must be 11 numeric characters',
              }),
              Type.Null(),
            ]),
          ),
          i9DateVerified: Type.Optional(
            Type.Union([
              Type.String({ description: 'Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.' }),
              Type.Null(),
            ]),
          ),
          i9Notes: Type.Optional(
            Type.Union([
              Type.String({
                description: "Notes regarding employee's i9.<br  /> Max length: 4000",
              }),
              Type.Null(),
            ]),
          ),
          isI9Verified: Type.Optional(
            Type.Union([
              Type.Boolean({ description: 'Indicates if employee I9 is verified.' }),
              Type.Null(),
            ]),
          ),
          isSsnVerified: Type.Optional(
            Type.Union([
              Type.Boolean({ description: 'Indicates if employee SSN is verified.' }),
              Type.Null(),
            ]),
          ),
          ssnDateVerified: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The date of employer verification of employee SSN. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
              }),
              Type.Null(),
            ]),
          ),
          ssnNotes: Type.Optional(
            Type.Union([
              Type.String({
                description: "Notes regarding employee's SSN.<br  /> Max length: 4000",
              }),
              Type.Null(),
            ]),
          ),
          visaType: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Employee Visa type. Must match one of the system coded values.<br  /> Max length: 100',
              }),
              Type.Null(),
            ]),
          ),
          workAuthorization: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Employee work authorization. Must match one of the system coded values.<br  /> Max length: 100',
              }),
              Type.Null(),
            ]),
          ),
          workUntil: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'End date of employee work eligibility.  Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
              }),
              Type.Null(),
            ]),
          ),
        },
        {
          additionalProperties: false,
          description: 'Add or update I-9 work authorization information.',
        },
      ),
    ),
  },
  { ref: 'employee', additionalProperties: false, description: 'The employee model' },
)

export type Employee = Static<typeof EmployeeSchema>

export const EmployeeIdResponseSchema = Type.Object(
  { employeeId: Type.Optional(Type.String({ description: 'The EmployeeId' })) },
  { ref: 'employeeIdResponse', description: 'The EmployeeId Response Model' },
)

export type EmployeeIdResponse = Static<typeof EmployeeIdResponseSchema>

export const EmployeeInfoSchema = Type.Object(
  {
    employeeId: Type.Optional(
      Type.Union([Type.String({ description: 'Employee Id.<br  /> Max length: 10' }), Type.Null()]),
    ),
    statusCode: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Employee current work status. Common values are *A* (Active), *L* (Leave of Absence), *T* (Terminated). <br  />Max length: 20',
        }),
        Type.Null(),
      ]),
    ),
    statusTypeCode: Type.Optional(
      Type.Union([
        Type.String({ description: 'Employee current work status type. <br  />Max length: 10' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'employeeInfo', additionalProperties: false, description: 'The employee info model' },
)

export type EmployeeInfo = Static<typeof EmployeeInfoSchema>

export const ErrorSchema = Type.Object(
  {
    field: Type.Optional(
      Type.String({
        description:
          'The name of the field, or property in the request message that contains an error.',
      }),
    ),
    message: Type.Optional(Type.String({ description: 'The error message.' })),
    options: Type.Optional(
      Type.Array(
        Type.Object(
          {
            code: Type.Optional(
              Type.String({ description: 'The code associated with this option.' }),
            ),
            description: Type.Optional(
              Type.String({ description: 'The description of the option.' }),
            ),
          },
          { description: 'The error option model' },
        ),
        {
          description:
            'A list of options associated with this error. These options may indicate valid values for the field, or property that contains an error.',
        },
      ),
    ),
    path: Type.Optional(
      Type.String({
        description:
          'The JSON path of the field, or property, that contains an error in the request message.',
      }),
    ),
  },
  { ref: 'error', description: 'The error model' },
)

export type Error = Static<typeof ErrorSchema>

export const LocalTaxSchema = Type.Object(
  {
    exemptions: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Local tax exemptions value.<br  />Decimal (12,2)' }),
        Type.Null(),
      ]),
    ),
    exemptions2: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Local tax exemptions 2 value.<br  />Decimal (12,2)' }),
        Type.Null(),
      ]),
    ),
    filingStatus: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Employee local tax filing status. Must match specific local tax setup. <br  /> Max length: 50',
        }),
        Type.Null(),
      ]),
    ),
    residentPSD: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Resident PSD (political subdivision code) applicable in PA. Must match Company setup.<br  /> Max length: 9',
        }),
        Type.Null(),
      ]),
    ),
    taxCode: Type.Optional(
      Type.Union([
        Type.String({ description: 'Local tax code.<br  />Max length: 50' }),
        Type.Null(),
      ]),
    ),
    workPSD: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Work location PSD. Must match Company setup. <br  /> Max length: 9',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'localTax', additionalProperties: false, description: 'The Local Tax model' },
)

export type LocalTax = Static<typeof LocalTaxSchema>

export const NonPrimaryStateTaxSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.Union([
        Type.Number({ description: 'State tax code.<br  /> Max length: 50' }),
        Type.Null(),
      ]),
    ),
    deductionsAmount: Type.Optional(
      Type.Number({
        description:
          'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
      }),
    ),
    dependentsAmount: Type.Optional(
      Type.Number({
        description:
          'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
      }),
    ),
    exemptions: Type.Optional(
      Type.Union([
        Type.Number({ description: 'State tax exemptions value.<br  />Decimal (12,2)' }),
        Type.Null(),
      ]),
    ),
    exemptions2: Type.Optional(
      Type.Union([
        Type.Number({ description: 'State tax exemptions 2 value.<br  />Decimal (12,2)' }),
        Type.Null(),
      ]),
    ),
    filingStatus: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
        }),
        Type.Null(),
      ]),
    ),
    higherRate: Type.Optional(
      Type.Boolean({
        description:
          'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
      }),
    ),
    otherIncomeAmount: Type.Optional(
      Type.Number({
        description:
          'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
      }),
    ),
    percentage: Type.Optional(
      Type.Union([
        Type.Number({ description: 'State Tax percentage. <br  />Decimal (12,2)' }),
        Type.Null(),
      ]),
    ),
    reciprocityCode: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Non-primary state tax reciprocity code.<br  /> Max length: 50',
        }),
        Type.Null(),
      ]),
    ),
    specialCheckCalc: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br  />Max length: 10',
        }),
        Type.Null(),
      ]),
    ),
    taxCalculationCode: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
        }),
        Type.Null(),
      ]),
    ),
    taxCode: Type.Optional(
      Type.Union([
        Type.String({ description: 'State tax code.<br  /> Max length: 50' }),
        Type.Null(),
      ]),
    ),
    w4FormYear: Type.Optional(
      Type.Integer({ description: 'The state W4 form year <br  />Integer' }),
    ),
  },
  {
    ref: 'nonPrimaryStateTax',
    additionalProperties: false,
    description: 'The Non-Primary State Tax model',
  },
)

export type NonPrimaryStateTax = Static<typeof NonPrimaryStateTaxSchema>

export const PayStatementDetailsSchema = Type.Object(
  {
    amount: Type.Optional(Type.Union([Type.Number({ description: '.<br />' }), Type.Null()])),
    checkDate: Type.Optional(Type.Union([Type.String({ description: '.<br />' }), Type.Null()])),
    det: Type.Optional(Type.Union([Type.String({ description: '.<br />' }), Type.Null()])),
    detCode: Type.Optional(Type.Union([Type.String({ description: '.<br />' }), Type.Null()])),
    detType: Type.Optional(Type.Union([Type.String({ description: '.<br />' }), Type.Null()])),
    eligibleCompensation: Type.Optional(
      Type.Union([Type.Number({ description: '.<br />' }), Type.Null()]),
    ),
    hours: Type.Optional(Type.Union([Type.Number({ description: '.<br />' }), Type.Null()])),
    rate: Type.Optional(Type.Union([Type.Number({ description: '.<br />' }), Type.Null()])),
    transactionNumber: Type.Optional(Type.Integer({ description: '<br />' })),
    transactionType: Type.Optional(
      Type.Union([Type.String({ description: '.<br />' }), Type.Null()]),
    ),
    year: Type.Optional(Type.Integer({ description: '.<br />' })),
  },
  {
    ref: 'payStatementDetails',
    additionalProperties: false,
    description: 'The pay statement details model',
  },
)

export type PayStatementDetails = Static<typeof PayStatementDetailsSchema>

export const PayStatementSummarySchema = Type.Object(
  {
    autoPay: Type.Optional(Type.Boolean({ description: '.<br />' })),
    beginDate: Type.Optional(Type.Union([Type.String({ description: '.<br />' }), Type.Null()])),
    checkDate: Type.Optional(Type.Union([Type.String({ description: '.<br />' }), Type.Null()])),
    checkNumber: Type.Optional(Type.Integer({ description: '.<br />' })),
    directDepositAmount: Type.Optional(
      Type.Union([Type.Number({ description: '.<br />' }), Type.Null()]),
    ),
    endDate: Type.Optional(Type.Union([Type.String({ description: '.<br />' }), Type.Null()])),
    grossPay: Type.Optional(Type.Union([Type.Number({ description: '.<br />' }), Type.Null()])),
    hours: Type.Optional(Type.Union([Type.Number({ description: '.<br />' }), Type.Null()])),
    netCheck: Type.Optional(Type.Union([Type.Number({ description: '.<br />' }), Type.Null()])),
    netPay: Type.Optional(Type.Union([Type.Number({ description: '.<br />' }), Type.Null()])),
    overtimeDollars: Type.Optional(
      Type.Union([Type.Number({ description: '.<br />' }), Type.Null()]),
    ),
    overtimeHours: Type.Optional(
      Type.Union([Type.Number({ description: '.<br />' }), Type.Null()]),
    ),
    process: Type.Optional(Type.Integer({ description: '.<br />' })),
    regularDollars: Type.Optional(
      Type.Union([Type.Number({ description: '.<br />' }), Type.Null()]),
    ),
    regularHours: Type.Optional(Type.Union([Type.Number({ description: '.<br />' }), Type.Null()])),
    transactionNumber: Type.Optional(Type.Integer({ description: '<br />' })),
    voucherNumber: Type.Optional(Type.Integer({ description: '.<br />' })),
    workersCompCode: Type.Optional(
      Type.Union([Type.String({ description: '.<br />' }), Type.Null()]),
    ),
    year: Type.Optional(Type.Integer({ description: '.<br />' })),
  },
  {
    ref: 'payStatementSummary',
    additionalProperties: false,
    description: 'The pay statement summary model',
  },
)

export type PayStatementSummary = Static<typeof PayStatementSummarySchema>

export const SensitiveDataSchema = Type.Object(
  {
    disability: Type.Optional(
      Type.Object(
        {
          disability: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "Description of employee's disability or accommodation.<br  />Max length: 50",
              }),
              Type.Null(),
            ]),
          ),
          disabilityClassifications: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  classification: Type.Optional(
                    Type.Union([
                      Type.String({
                        description:
                          'Indicates the type of disability. This field is only allowed if hasDisability is set to 1=Yes. Values include:<br  /><br  />Auditory<br  />Cognitive, learning, and neurological<br  />Physical<br  />Speech<br  />Vision<br  />Prefer not to say<br  /><br  />Valid values can be obtained from Company Codes endpoint, codeResource = disabilityClassification',
                      }),
                      Type.Null(),
                    ]),
                  ),
                },
                { description: 'The disabilty classifications model' },
              ),
              { description: "Add or update employee's disability classifications" },
            ),
          ),
          hasDisability: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Indicates if the employee has a disability. Values include:<br  /><br  />0 = No<br  />1 = Yes<br  />2 = Prefer not to say',
              }),
              Type.Null(),
            ]),
          ),
        },
        { additionalProperties: false, description: 'Add or update disability data.' },
      ),
    ),
    ethnicity: Type.Optional(
      Type.Object(
        {
          ethnicRacialIdentities: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  description: Type.Optional(
                    Type.Union([
                      Type.String({
                        description:
                          "Employee's preferred or chosen ethnicity or race.<br  />Max length: 40.",
                      }),
                      Type.Null(),
                    ]),
                  ),
                },
                { description: 'The ethnic racial identity model' },
              ),
              { description: 'Add or update Ethnic Racial Identity' },
            ),
          ),
          ethnicity: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "Employee's legal ethnicity or race.<br  />A = Asian<br  />B = Black<br  />H = Hispanic<br  />I = American Indian<br  />N = Native Hawaiian or Pacific Islander<br  />T = Two or More Races<br  />W = White<br  /><br  />Valid values can be obtained from Company Codes endpoint, codeResource = ethnicity",
              }),
              Type.Null(),
            ]),
          ),
        },
        { additionalProperties: false, description: 'Add or update ethnicity data.' },
      ),
    ),
    gender: Type.Optional(
      Type.Object(
        {
          displayPronouns: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  "Specifies whether employee's preferred pronouns will be displayed to co-workers in Community, Directory, etc. Values include:<br  /><br  />0 = No<br  />1 = Yes",
              }),
              Type.Null(),
            ]),
          ),
          genderIdentityDescription: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "Employee's preferred or chosen gender identification.<br  />Max length: 40",
              }),
              Type.Null(),
            ]),
          ),
          identifyAsLegalGender: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "Employee's self-identification of legal gender. Numerical values include:<br  /><br  />0 = No<br  />1 = Yes<br  />2 = Prefer not to say",
              }),
              Type.Null(),
            ]),
          ),
          legalGender: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "Employee's legal gender. Values include:<br  /><br  />M = Male<br  />F = Female<br  /><br  />Valid values can be obtained from Company Codes endpoint, codeResource = legalGender",
              }),
              Type.Null(),
            ]),
          ),
          pronouns: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "Employee's preferred or chosen pronouns. Values include:<br  /><br  />He / Him / His<br  />She / Her / Hers<br  />They / Them / Theirs<br  />Prefer not to say<br  /><br  />Valid values can be obtained from Company Codes endpoint, codeResource = preferredPronouns",
              }),
              Type.Null(),
            ]),
          ),
          sexualOrientation: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "Employee's self-identification of sexual orientation. Values may include values below. Additionally, any custom value may be provided.<br  /><br  />Asexual<br  />Gay / Lesbian<br  />Heterosexual / Straight<br  />Pansexual<br  />Queer<br  />Bisexual<br  />Prefer not to say",
              }),
              Type.Null(),
            ]),
          ),
        },
        { additionalProperties: false, description: 'Add or update gender data.' },
      ),
    ),
    veteran: Type.Optional(
      Type.Object(
        {
          isVeteran: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Indicates if the employee is a veteran.  Values include:<br  /><br  />0 = No<br  />1 = Yes<br  />2 = Prefer not to say',
              }),
              Type.Null(),
            ]),
          ),
          veteran: Type.Optional(
            Type.Union([
              Type.String({ description: "Employee's Veteran Notes<br  />Max length: 50" }),
              Type.Null(),
            ]),
          ),
        },
        { additionalProperties: false, description: 'Add or update veteran data.' },
      ),
    ),
  },
  { ref: 'sensitiveData', additionalProperties: false, description: 'The sensitive data model' },
)

export type SensitiveData = Static<typeof SensitiveDataSchema>

export const StagedEmployeeSchema = Type.Object(
  {
    additionalDirectDeposit: Type.Optional(
      Type.Array(
        Type.Object(
          {
            accountNumber: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Account number, entered without special characters and spaces. <br  />Max length: 17<br />',
                }),
                Type.Null(),
              ]),
            ),
            accountType: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br   />Max length: 1<br />',
                }),
                Type.Null(),
              ]),
            ),
            amount: Type.Optional(
              Type.Union([
                Type.Number({
                  description:
                    'Amount value to be deposited to the account.<br  />Decimal (12,2)<br />',
                }),
                Type.Null(),
              ]),
            ),
            amountType: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Amount type to indicate the context of the amount. Common values are *F* (FLAT), *F-* (Net Minus), *P* (Percent). <br  /> Max length: 5<br />',
                }),
                Type.Null(),
              ]),
            ),
            isSkipPreNote: Type.Optional(
              Type.Union([
                Type.Boolean({ description: 'Indicates if account will not pre-note.<br />' }),
                Type.Null(),
              ]),
            ),
            preNoteDate: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
                }),
                Type.Null(),
              ]),
            ),
            routingNumber: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'ABA Transit Routing Number, entered without dashes or spaces. <br  />Max length: 9<br />',
                }),
                Type.Null(),
              ]),
            ),
          },
          { additionalProperties: false, description: 'The additional direct deposit model' },
        ),
        {
          maxItems: 4,
          description:
            'Add up to 19 direct deposit accounts in addition to the main direct deposit account. IMPORTANT: A direct deposit update will remove ALL existing main and additional direct deposit information in WebPay and replace with information provided on the request. GET API will not return direct deposit data.',
        },
      ),
    ),
    benefitSetup: Type.Optional(
      Type.Array(
        Type.Object(
          {
            benefitClass: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Benefit Class code. Values are configured in Web Pay Company > Setup > Benefits > Classes.<br  />Max length: 30',
                }),
                Type.Null(),
              ]),
            ),
            benefitClassEffectiveDate: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Date when Benefit Class takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                }),
                Type.Null(),
              ]),
            ),
            benefitSalary: Type.Optional(
              Type.Union([
                Type.Number({
                  description: 'Salary used to configure benefits.<br  />Decimal(12,2)',
                }),
                Type.Null(),
              ]),
            ),
            benefitSalaryEffectiveDate: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Date when Benefit Salary takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                }),
                Type.Null(),
              ]),
            ),
            doNotApplyAdministrativePeriod: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Applicable only for ACA Enhanced clients and Benefit Classes with ACA Employment Type of Full Time.',
                }),
                Type.Null(),
              ]),
            ),
            isMeasureAcaEligibility: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Only valid for ACA Enhanced clients and Benefit Classes that are ACA Employment Type of Full Time.',
                }),
                Type.Null(),
              ]),
            ),
          },
          { additionalProperties: false, description: 'The benefit setup model' },
        ),
        {
          maxItems: 1,
          description:
            'Add setup values used for employee benefits integration, insurance plan settings, and ACA reporting.',
        },
      ),
    ),
    birthDate: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Employee birthdate. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
        }),
        Type.Null(),
      ]),
    ),
    customBooleanFields: Type.Optional(
      Type.Array(
        Type.Object(
          {
            category: Type.Literal('PayrollAndHR', {
              description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
            }),
            label: Type.Union([
              Type.String({
                description:
                  'The custom field label whose value is to be added/updated. Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
              }),
              Type.Null(),
            ]),
            value: Type.Union([
              Type.Boolean({ description: 'The custom boolean field value.' }),
              Type.Null(),
            ]),
          },
          { additionalProperties: false, description: '' },
        ),
        { maxItems: 8, description: 'Up to 8 custom fields of boolean (checkbox) type value.' },
      ),
    ),
    customDateFields: Type.Optional(
      Type.Array(
        Type.Object(
          {
            category: Type.Literal('PayrollAndHR', {
              description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
            }),
            label: Type.Union([
              Type.String({
                description:
                  'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
              }),
              Type.Null(),
            ]),
            value: Type.Union([
              Type.String({
                description:
                  'The custom date field value.  Common formats include MM-DD-CCYY, CCYY-MM-DD.',
              }),
              Type.Null(),
            ]),
          },
          { additionalProperties: false, description: '' },
        ),
        { maxItems: 8, description: 'Up to 8 custom fields of the date type value.' },
      ),
    ),
    customDropDownFields: Type.Optional(
      Type.Array(
        Type.Object(
          {
            category: Type.Literal('PayrollAndHR', {
              description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
            }),
            label: Type.Union([
              Type.String({
                description:
                  'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
              }),
              Type.Null(),
            ]),
            value: Type.Union([
              Type.String({
                description:
                  'The custom dropdown field value.  Values are configured in Web Pay Company > Setup > List Values > Lookup Values > Custom Fields: PayrollAndHR.  Max length: 10.',
              }),
              Type.Null(),
            ]),
          },
          { additionalProperties: false, description: '' },
        ),
        { maxItems: 8, description: 'Up to 8 custom fields of the dropdown type value.' },
      ),
    ),
    customNumberFields: Type.Optional(
      Type.Array(
        Type.Object(
          {
            category: Type.Literal('PayrollAndHR', {
              description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
            }),
            label: Type.Union([
              Type.String({
                description:
                  'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
              }),
              Type.Null(),
            ]),
            value: Type.Union([
              Type.Number({ description: 'The custom number field value.  Decimal (18,6).' }),
              Type.Null(),
            ]),
          },
          { additionalProperties: false, description: '' },
        ),
        { maxItems: 8, description: 'Up to 8 custom fields of numeric type value.' },
      ),
    ),
    customTextFields: Type.Optional(
      Type.Array(
        Type.Object(
          {
            category: Type.Literal('PayrollAndHR', {
              description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
            }),
            label: Type.Union([
              Type.String({
                description:
                  'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
              }),
              Type.Null(),
            ]),
            value: Type.Union([
              Type.String({ description: 'The custom text field value.  Max length: 255.' }),
              Type.Null(),
            ]),
          },
          { additionalProperties: false, description: '' },
        ),
        { maxItems: 8, description: 'Up to 8 custom fields of text type value.' },
      ),
    ),
    departmentPosition: Type.Optional(
      Type.Array(
        Type.Object(
          {
            changeReason: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Employee department/position change reason. Must match Company setup. <br  />Max length: 15',
                }),
                Type.Null(),
              ]),
            ),
            clockBadgeNumber: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Employee clock badge number. Defaults to employeeId. <br  />Max length: 10',
                }),
                Type.Null(),
              ]),
            ),
            costCenter1: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
                }),
                Type.Null(),
              ]),
            ),
            costCenter2: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
                }),
                Type.Null(),
              ]),
            ),
            costCenter3: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
                }),
                Type.Null(),
              ]),
            ),
            effectiveDate: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'The date the position takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                }),
                Type.Null(),
              ]),
            ),
            employeeType: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Employee current employment type. Common values *RFT (Regular Full Time), RPT (Regular Part Time), SNL (Seasonal), TFT (Temporary Full Time), TPT (Temporary Part Time)*. <br  />Max length: 10',
                }),
                Type.Null(),
              ]),
            ),
            equalEmploymentOpportunityClass: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Values are configured in Company > Setup > HR > EEO Classes.<br  /> Max length: 10',
                }),
                Type.Null(),
              ]),
            ),
            isMinimumWageExempt: Type.Optional(
              Type.Union([
                Type.Boolean({ description: 'Indicates if employee is exempt from minimum wage.' }),
                Type.Null(),
              ]),
            ),
            isOvertimeExempt: Type.Optional(
              Type.Union([
                Type.Boolean({ description: 'Indicates if employee is exempt from overtime.' }),
                Type.Null(),
              ]),
            ),
            isSupervisorReviewer: Type.Optional(
              Type.Union([
                Type.Boolean({ description: 'Indicates if employee is a supervisor or reviewer.' }),
                Type.Null(),
              ]),
            ),
            isUnionDuesCollected: Type.Optional(
              Type.Union([
                Type.Boolean({ description: 'Indicates if union dues are collected.' }),
                Type.Null(),
              ]),
            ),
            isUnionInitiationCollected: Type.Optional(
              Type.Union([
                Type.Boolean({ description: 'Indicates if initiations fees are collected.' }),
                Type.Null(),
              ]),
            ),
            jobTitle: Type.Optional(
              Type.Union([
                Type.String({ description: 'Employee current job title. <br  />Max length: 50' }),
                Type.Null(),
              ]),
            ),
            payGroup: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Employee pay group. Must match Company setup. <br  /> Max length: 20',
                }),
                Type.Null(),
              ]),
            ),
            positionCode: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Employee position code. Must match Company setup.<br  />Max length: 20',
                }),
                Type.Null(),
              ]),
            ),
            shift: Type.Optional(
              Type.Union([
                Type.String({ description: 'Employee work shift.<br  />Max length: 255' }),
                Type.Null(),
              ]),
            ),
            supervisorCompanyNumber: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    "Supervisor's company number. Defaults to employee company number.<br  />Max length: 9",
                }),
                Type.Null(),
              ]),
            ),
            supervisorEmployeeId: Type.Optional(
              Type.Union([
                Type.String({ description: 'EmployeeId of the supervisor. <br  />Max length: 10' }),
                Type.Null(),
              ]),
            ),
            tipped: Type.Optional(
              Type.Union([
                Type.String({ description: 'Indicates if employee receives tips.' }),
                Type.Null(),
              ]),
            ),
            unionAffiliationDate: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Employee union affiliation effective date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                }),
                Type.Null(),
              ]),
            ),
            unionCode: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Employee union code. Must match Company setup. <br  />Max length: 10',
                }),
                Type.Null(),
              ]),
            ),
            unionPosition: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Employee union position. Must match Company setup. <br  />Max length: 30',
                }),
                Type.Null(),
              ]),
            ),
            workersCompensation: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Employee worker compensation code. Must match Company setup.<br  /> Max length: 10',
                }),
                Type.Null(),
              ]),
            ),
          },
          { additionalProperties: false, description: 'The Department Position model' },
        ),
        {
          maxItems: 1,
          description:
            'Add home department cost center, position, supervisor, reviewer, employment type, EEO class, pay settings, and union information.',
        },
      ),
    ),
    disabilityDescription: Type.Optional(
      Type.Union([
        Type.String({ description: 'Indicates if employee has disability status.' }),
        Type.Null(),
      ]),
    ),
    employeeId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Leave blank to have Web Pay automatically assign the next available employee ID.<br  /> Max length: 10',
        }),
        Type.Null(),
      ]),
    ),
    ethnicity: Type.Optional(
      Type.Union([
        Type.String({ description: 'Employee ethnicity.<br  /> Max length: 10' }),
        Type.Null(),
      ]),
    ),
    federalTax: Type.Optional(
      Type.Array(
        Type.Object(
          {
            amount: Type.Optional(
              Type.Union([
                Type.Number({ description: 'Tax amount. <br  />Decimal (12,2)' }),
                Type.Null(),
              ]),
            ),
            deductionsAmount: Type.Optional(
              Type.Number({
                description:
                  'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
              }),
            ),
            dependentsAmount: Type.Optional(
              Type.Number({
                description:
                  'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
              }),
            ),
            exemptions: Type.Optional(
              Type.Union([
                Type.Number({ description: 'Federal tax exemptions value. <br  />Decimal (12,2)' }),
                Type.Null(),
              ]),
            ),
            filingStatus: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Employee federal filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
                }),
                Type.Null(),
              ]),
            ),
            higherRate: Type.Optional(
              Type.Boolean({
                description:
                  'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
              }),
            ),
            otherIncomeAmount: Type.Optional(
              Type.Number({
                description:
                  'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
              }),
            ),
            percentage: Type.Optional(
              Type.Union([
                Type.Number({ description: 'Tax percentage. <br  />Decimal (12,2)' }),
                Type.Null(),
              ]),
            ),
            taxCalculationCode: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
                }),
                Type.Null(),
              ]),
            ),
            w4FormYear: Type.Optional(
              Type.Integer({ description: 'The federal W4 form year <br  />Integer' }),
            ),
          },
          { additionalProperties: false, description: 'The Federal Tax model' },
        ),
        {
          maxItems: 1,
          description:
            'Add federal tax amount type (taxCalculationCode), amount or percentage, filing status, and exemptions.',
        },
      ),
    ),
    firstName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Employee first name. <br  />Max length: 40' }),
        Type.Null(),
      ]),
    ),
    fitwExemptReason: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Reason code for FITW exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
        }),
        Type.Null(),
      ]),
    ),
    futaExemptReason: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Reason code for FUTA exemption. Common values are *501* (5019c)(3) Organization), *IC* (Independent Contractor).<br  /> Max length: 30',
        }),
        Type.Null(),
      ]),
    ),
    gender: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Employee gender. Common values *M* (Male), *F* (Female). <br  />Max length: 1',
        }),
        Type.Null(),
      ]),
    ),
    homeAddress: Type.Optional(
      Type.Array(
        Type.Object(
          {
            address1: Type.Optional(
              Type.Union([
                Type.String({ description: '1st address line.<br  /> Max length: 40' }),
                Type.Null(),
              ]),
            ),
            address2: Type.Optional(
              Type.Union([
                Type.String({ description: '2nd address line. <br  /> Max length: 40' }),
                Type.Null(),
              ]),
            ),
            city: Type.Optional(
              Type.Union([
                Type.String({ description: 'City.<br  /> Max length: 40' }),
                Type.Null(),
              ]),
            ),
            country: Type.Optional(
              Type.Union([
                Type.String({ description: 'Country.<br  /> Max length: 30' }),
                Type.Null(),
              ]),
            ),
            county: Type.Optional(
              Type.Union([
                Type.String({ description: 'County.<br  /> Max length: 30' }),
                Type.Null(),
              ]),
            ),
            emailAddress: Type.Optional(
              Type.Union([
                Type.String({ description: 'Email. <br  />Max length: 50' }),
                Type.Null(),
              ]),
            ),
            mobilePhone: Type.Optional(
              Type.Union([
                Type.String({ description: 'Mobile phone number.<br  /> Max length: 12' }),
                Type.Null(),
              ]),
            ),
            phone: Type.Optional(
              Type.Union([
                Type.String({ description: 'Phone number.<br  /> Max length: 12' }),
                Type.Null(),
              ]),
            ),
            postalCode: Type.Optional(
              Type.Union([
                Type.String({ description: 'Postal code.<br  /> Max length: 10' }),
                Type.Null(),
              ]),
            ),
            state: Type.Optional(
              Type.Union([
                Type.String({ description: 'State or province.<br  /> Max length: 2' }),
                Type.Null(),
              ]),
            ),
          },
          { additionalProperties: false, description: 'The address model' },
        ),
        {
          maxItems: 1,
          description: "Add employee's home address, personal phone numbers, and personal email.",
        },
      ),
    ),
    isEmployee943: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Indicates if employee in agriculture or farming.' }),
        Type.Null(),
      ]),
    ),
    isSmoker: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Indicates if employee is a smoker.' }),
        Type.Null(),
      ]),
    ),
    lastName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Employee last name. <br  />Max length: 40' }),
        Type.Null(),
      ]),
    ),
    localTax: Type.Optional(
      Type.Array(
        Type.Object(
          {
            exemptions: Type.Optional(
              Type.Union([
                Type.Number({ description: 'Local tax exemptions value.<br  />Decimal (12,2)' }),
                Type.Null(),
              ]),
            ),
            exemptions2: Type.Optional(
              Type.Union([
                Type.Number({ description: 'Local tax exemptions 2 value.<br  />Decimal (12,2)' }),
                Type.Null(),
              ]),
            ),
            filingStatus: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Employee local tax filing status. Must match specific local tax setup. <br  /> Max length: 50',
                }),
                Type.Null(),
              ]),
            ),
            residentPSD: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Resident PSD (political subdivision code) applicable in PA. Must match Company setup.<br  /> Max length: 9',
                }),
                Type.Null(),
              ]),
            ),
            taxCode: Type.Optional(
              Type.Union([
                Type.String({ description: 'Local tax code.<br  />Max length: 50' }),
                Type.Null(),
              ]),
            ),
            workPSD: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'Work location PSD. Must match Company setup. <br  /> Max length: 9',
                }),
                Type.Null(),
              ]),
            ),
          },
          { additionalProperties: false, description: 'The Local Tax model' },
        ),
        {
          maxItems: 5,
          description: 'Add local tax code, filing status, and exemptions including PA-PSD taxes.',
        },
      ),
    ),
    mainDirectDeposit: Type.Optional(
      Type.Array(
        Type.Object(
          {
            accountNumber: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Account number, entered without special characters and spaces. <br  />Max length: 17',
                }),
                Type.Null(),
              ]),
            ),
            accountType: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br   />Max length: 1',
                }),
                Type.Null(),
              ]),
            ),
            isSkipPreNote: Type.Optional(
              Type.Union([
                Type.Boolean({ description: 'Indicates if account will not pre-note.' }),
                Type.Null(),
              ]),
            ),
            preNoteDate: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                }),
                Type.Null(),
              ]),
            ),
            routingNumber: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'ABA Transit Routing Number, entered without dashes or spaces. <br  />Max length: 9',
                }),
                Type.Null(),
              ]),
            ),
          },
          { additionalProperties: false, description: 'The Main Direct Deposit model' },
        ),
        {
          maxItems: 1,
          description:
            'Add the main direct deposit account. After deposits are made to any additional direct deposit accounts, the remaining net check is deposited in the main direct deposit account. IMPORTANT: A direct deposit update will remove ALL existing main and additional direct deposit information in WebPay and replace with what is provided on the request. GET API will not return direct deposit data.',
        },
      ),
    ),
    maritalStatus: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Employee marital status. Common values *D (Divorced), M (Married), S (Single), W (Widowed)*. <br  />Max length: 10',
        }),
        Type.Null(),
      ]),
    ),
    medExemptReason: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Reason code for Medicare exemption. Common values are *501* (5019c)(3) Organization), *IC* (Independent Contractor).<br  /> Max length: 30',
        }),
        Type.Null(),
      ]),
    ),
    middleName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Employee middle name.<br  /> Max length: 20' }),
        Type.Null(),
      ]),
    ),
    nonPrimaryStateTax: Type.Optional(
      Type.Array(
        Type.Object(
          {
            amount: Type.Optional(
              Type.Union([
                Type.Number({ description: 'State tax code.<br  /> Max length: 50' }),
                Type.Null(),
              ]),
            ),
            deductionsAmount: Type.Optional(
              Type.Number({
                description:
                  'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
              }),
            ),
            dependentsAmount: Type.Optional(
              Type.Number({
                description:
                  'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
              }),
            ),
            exemptions: Type.Optional(
              Type.Union([
                Type.Number({ description: 'State tax exemptions value.<br  />Decimal (12,2)' }),
                Type.Null(),
              ]),
            ),
            exemptions2: Type.Optional(
              Type.Union([
                Type.Number({ description: 'State tax exemptions 2 value.<br  />Decimal (12,2)' }),
                Type.Null(),
              ]),
            ),
            filingStatus: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
                }),
                Type.Null(),
              ]),
            ),
            higherRate: Type.Optional(
              Type.Boolean({
                description:
                  'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
              }),
            ),
            otherIncomeAmount: Type.Optional(
              Type.Number({
                description:
                  'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
              }),
            ),
            percentage: Type.Optional(
              Type.Union([
                Type.Number({ description: 'State Tax percentage. <br  />Decimal (12,2)' }),
                Type.Null(),
              ]),
            ),
            reciprocityCode: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'Non-primary state tax reciprocity code.<br  /> Max length: 50',
                }),
                Type.Null(),
              ]),
            ),
            specialCheckCalc: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br  />Max length: 10',
                }),
                Type.Null(),
              ]),
            ),
            taxCalculationCode: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
                }),
                Type.Null(),
              ]),
            ),
            taxCode: Type.Optional(
              Type.Union([
                Type.String({ description: 'State tax code.<br  /> Max length: 50' }),
                Type.Null(),
              ]),
            ),
            w4FormYear: Type.Optional(
              Type.Integer({ description: 'The state W4 form year <br  />Integer' }),
            ),
          },
          { additionalProperties: false, description: 'The Non-Primary State Tax model' },
        ),
        {
          maxItems: 1,
          description:
            'Add non-primary state tax code, amount type (taxCalculationCode), amount or percentage, filing status, exemptions, supplemental check (specialCheckCalc), and reciprocity code information.',
        },
      ),
    ),
    preferredName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Employee preferred display name.<br  /> Max length: 20' }),
        Type.Null(),
      ]),
    ),
    primaryPayRate: Type.Optional(
      Type.Array(
        Type.Object(
          {
            baseRate: Type.Optional(
              Type.Union([
                Type.Number({
                  description:
                    'Employee base rate, used for Hourly employees. <br  />Decimal (12,2)',
                }),
                Type.Null(),
              ]),
            ),
            changeReason: Type.Optional(
              Type.Union([
                Type.String({ description: 'Pay rate change reason.<br  /> Max length: 30' }),
                Type.Null(),
              ]),
            ),
            defaultHours: Type.Optional(
              Type.Union([
                Type.Number({
                  description:
                    'Employee default hours consistently worked. If autoPayType is set to D, employee will be paid hourly base rate for the defaultHours. <br  />Decimal (12,2)',
                }),
                Type.Null(),
              ]),
            ),
            effectiveDate: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    "The date the employee's pay rate takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.",
                }),
                Type.Null(),
              ]),
            ),
            isAutoPay: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'If set to *True*, employee will be paid automatically using deafultHours.',
                }),
                Type.Null(),
              ]),
            ),
            payFrequency: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Employee current pay frequency. Common values are *A (Annual), B (Bi-Weekly), D (Daily), M (Monthly), S (Semi-Monthly), Q (Quarterly), W (Weekly)*. <br  />Max length: 5',
                }),
                Type.Null(),
              ]),
            ),
            payGrade: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Employee pay grade. Must match Company setup. <br  /> Max length: 10',
                }),
                Type.Null(),
              ]),
            ),
            payType: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Employee pay type (rate code). Valid values are *Hourly* or *Salary*. <br  />Max length: 10',
                }),
                Type.Null(),
              ]),
            ),
            ratePer: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Employee base rate frequency used with payType Hourly. Common values are *Hour, Week*. Default is Hour. <br  />Max length: 10',
                }),
                Type.Null(),
              ]),
            ),
            salary: Type.Optional(
              Type.Union([
                Type.Number({
                  description:
                    'Employee gross salary per pay period used with payType Salary.<br  />Decimal (12,6)',
                }),
                Type.Null(),
              ]),
            ),
          },
          { additionalProperties: false, description: 'The Primary Pay Rate model' },
        ),
        {
          maxItems: 1,
          description: 'Add hourly or salary pay rate, effective date, and pay frequency.',
        },
      ),
    ),
    primaryStateTax: Type.Optional(
      Type.Array(
        Type.Object(
          {
            amount: Type.Optional(
              Type.Union([
                Type.Number({ description: 'State tax code.<br  /> Max length: 50' }),
                Type.Null(),
              ]),
            ),
            deductionsAmount: Type.Optional(
              Type.Number({
                description:
                  'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
              }),
            ),
            dependentsAmount: Type.Optional(
              Type.Number({
                description:
                  'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
              }),
            ),
            exemptions: Type.Optional(
              Type.Union([
                Type.Number({ description: 'State tax exemptions value.<br  />Decimal (12,2)' }),
                Type.Null(),
              ]),
            ),
            exemptions2: Type.Optional(
              Type.Union([
                Type.Number({ description: 'State tax exemptions 2 value.<br  />Decimal (12,2)' }),
                Type.Null(),
              ]),
            ),
            filingStatus: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
                }),
                Type.Null(),
              ]),
            ),
            higherRate: Type.Optional(
              Type.Boolean({
                description:
                  'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
              }),
            ),
            otherIncomeAmount: Type.Optional(
              Type.Number({
                description:
                  'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
              }),
            ),
            percentage: Type.Optional(
              Type.Union([
                Type.Number({ description: 'State Tax percentage. <br  />Decimal (12,2)' }),
                Type.Null(),
              ]),
            ),
            specialCheckCalc: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br  />Max length: 10',
                }),
                Type.Null(),
              ]),
            ),
            taxCalculationCode: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
                }),
                Type.Null(),
              ]),
            ),
            taxCode: Type.Optional(
              Type.Union([
                Type.String({ description: 'State tax code.<br  /> Max length: 50' }),
                Type.Null(),
              ]),
            ),
            w4FormYear: Type.Optional(
              Type.Integer({ description: 'The state W4 form year <br  />Integer' }),
            ),
          },
          { additionalProperties: false, description: 'The State Tax model' },
        ),
        {
          maxItems: 1,
          description:
            'Add primary state tax code, amount type (taxCalculationCode), amount or percentage, filing status, exemptions, and supplemental check (specialCheckCalc) information. Only one primary state is allowed.',
        },
      ),
    ),
    priorLastName: Type.Optional(
      Type.Union([
        Type.String({ description: 'Prior last name if applicable.<br  />Max length: 40' }),
        Type.Null(),
      ]),
    ),
    salutation: Type.Optional(
      Type.Union([
        Type.String({ description: 'Employee preferred salutation. <br  />Max length: 10' }),
        Type.Null(),
      ]),
    ),
    sitwExemptReason: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Reason code for SITW exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
        }),
        Type.Null(),
      ]),
    ),
    ssExemptReason: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Reason code for Social Security exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
        }),
        Type.Null(),
      ]),
    ),
    ssn: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Employee social security number. Leave it blank if valid social security number not available. <br  />Max length: 11',
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(
      Type.Array(
        Type.Object(
          {
            adjustedSeniorityDate: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Adjusted seniority date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                }),
                Type.Null(),
              ]),
            ),
            changeReason: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Employee status change reason. Must match Company setup.<br  /> Max length: 15',
                }),
                Type.Null(),
              ]),
            ),
            effectiveDate: Type.Optional(
              Type.Union([
                Type.String({ description: 'Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.' }),
                Type.Null(),
              ]),
            ),
            employeeStatus: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Employee current work status. Common values are *A* (Active), *L* (Leave of Absence), *T* (Terminated). <br  />Max length: 20',
                }),
                Type.Null(),
              ]),
            ),
            hireDate: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Employee hired date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                }),
                Type.Null(),
              ]),
            ),
            isEligibleForRehire: Type.Optional(
              Type.Union([
                Type.Boolean({ description: 'Indicates if employee eligible for rehire.' }),
                Type.Null(),
              ]),
            ),
          },
          { additionalProperties: false, description: 'The employee status model' },
        ),
        {
          maxItems: 1,
          description:
            'Add employee status, change reason, effective date, and adjusted seniority date. Note that companies that are still in Implementation cannot hire future employees.',
        },
      ),
    ),
    suffix: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Employee name suffix. Common values are *Jr, Sr, II*.<br  />Max length: 30',
        }),
        Type.Null(),
      ]),
    ),
    suiExemptReason: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Reason code for SUI exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
        }),
        Type.Null(),
      ]),
    ),
    suiState: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Employee SUI (State Unemployment Insurance) state. <br  />Max length: 2',
        }),
        Type.Null(),
      ]),
    ),
    taxDistributionCode1099R: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Employee 1099R distribution code. Common values are *7* (Normal Distribution), *F* (Charitable Gift Annuity). <br  />Max length: 1',
        }),
        Type.Null(),
      ]),
    ),
    taxForm: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Employee tax form for reporting income. Valid values are *W2, 1099M, 1099R*. Default is W2. <br  />Max length: 15',
        }),
        Type.Null(),
      ]),
    ),
    veteranDescription: Type.Optional(
      Type.Union([
        Type.String({ description: 'Indicates if employee is a veteran.' }),
        Type.Null(),
      ]),
    ),
    webTime: Type.Optional(
      Type.Object(
        {
          badgeNumber: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Badge number usually issued for time and attendance system use. <br  />Max length: 50',
              }),
              Type.Null(),
            ]),
          ),
          chargeRate: Type.Optional(
            Type.Union([
              Type.Number({
                description:
                  'Rate to be charged to third party for time worked by the employee. It is most commonly referenced in the Cost Center Charge, Cost Center Charge vs. Cost Reports, and the Customer Invoice time and attendance reports. <br  />Decimal (12,2)',
              }),
              Type.Null(),
            ]),
          ),
          isTimeLaborEnabled: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'If set to true, changes to employee data will be reflected in Web Time.',
              }),
              Type.Null(),
            ]),
          ),
        },
        {
          additionalProperties: false,
          description:
            'Add Web Time badge number and charge rate and synchronize Web Pay and Web Time employee data.',
        },
      ),
    ),
    workAddress: Type.Optional(
      Type.Array(
        Type.Object(
          {
            address1: Type.Optional(
              Type.Union([
                Type.String({ description: '1st address line.<br  /> Max length: 40' }),
                Type.Null(),
              ]),
            ),
            address2: Type.Optional(
              Type.Union([
                Type.String({ description: '2nd address line. <br  /> Max length: 40' }),
                Type.Null(),
              ]),
            ),
            city: Type.Optional(
              Type.Union([
                Type.String({ description: 'City.<br  /> Max length: 40' }),
                Type.Null(),
              ]),
            ),
            country: Type.Optional(
              Type.Union([
                Type.String({ description: 'Country.<br  /> Max length: 30' }),
                Type.Null(),
              ]),
            ),
            county: Type.Optional(
              Type.Union([
                Type.String({ description: 'County.<br  /> Max length: 30' }),
                Type.Null(),
              ]),
            ),
            emailAddress: Type.Optional(
              Type.Union([
                Type.String({ description: 'Email. <br  />Max length: 50' }),
                Type.Null(),
              ]),
            ),
            mobilePhone: Type.Optional(
              Type.Union([
                Type.String({ description: 'Mobile phone number.<br  /> Max length: 12' }),
                Type.Null(),
              ]),
            ),
            pager: Type.Optional(
              Type.Union([
                Type.String({ description: 'Employee pager number.<br  /> Max length: 20' }),
                Type.Null(),
              ]),
            ),
            phone: Type.Optional(
              Type.Union([
                Type.String({ description: 'Phone number.<br  /> Max length: 12' }),
                Type.Null(),
              ]),
            ),
            phoneExtension: Type.Optional(
              Type.Union([
                Type.String({ description: 'Phone number extension.<br  /> Max length: 10' }),
                Type.Null(),
              ]),
            ),
            postalCode: Type.Optional(
              Type.Union([
                Type.String({ description: 'Postal code.<br  /> Max length: 10' }),
                Type.Null(),
              ]),
            ),
            state: Type.Optional(
              Type.Union([
                Type.String({ description: 'State or province.<br  /> Max length: 2' }),
                Type.Null(),
              ]),
            ),
          },
          { additionalProperties: false, description: 'The address model' },
        ),
        {
          maxItems: 1,
          description:
            "Add employee's work address, phone numbers, and email. Work Location drop down field is not included.",
        },
      ),
    ),
    workEligibility: Type.Optional(
      Type.Array(
        Type.Object(
          {
            alienOrAdmissionDocumentNumber: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    "Employee USCIS or Admission Number. <br  /> Must be 7-10 characters and may begin with an 'A'",
                }),
                Type.Null(),
              ]),
            ),
            attestedDate: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'The date the I-9 Verification form was attested by Employer or Authorized representative. Common formats are *MM-DD-CCYY, CCYY-MM-DD*.',
                }),
                Type.Null(),
              ]),
            ),
            countryOfIssuance: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'If Foreign Passport number is provided, provide its country of issuance. Must match Paylocity setup.<br  /> Max length: 30',
                }),
                Type.Null(),
              ]),
            ),
            foreignPassportNumber: Type.Optional(
              Type.Union([
                Type.String({ description: 'Foreign Passport Number.<br  /> Max length: 50' }),
                Type.Null(),
              ]),
            ),
            i94AdmissionNumber: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'Form I-94 admission number.<br  /> Must be 11 numeric characters',
                }),
                Type.Null(),
              ]),
            ),
            i9DateVerified: Type.Optional(
              Type.Union([
                Type.String({ description: 'Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.' }),
                Type.Null(),
              ]),
            ),
            i9Notes: Type.Optional(
              Type.Union([
                Type.String({
                  description: "Notes regarding employee's i9.<br  /> Max length: 4000",
                }),
                Type.Null(),
              ]),
            ),
            isI9Verified: Type.Optional(
              Type.Union([
                Type.Boolean({ description: 'Indicates if employee I9 is verified.' }),
                Type.Null(),
              ]),
            ),
            isSsnVerified: Type.Optional(
              Type.Union([
                Type.Boolean({ description: 'Indicates if employee SSN is verified.' }),
                Type.Null(),
              ]),
            ),
            ssnDateVerified: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'The date of employer verification of employee SSN. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                }),
                Type.Null(),
              ]),
            ),
            ssnNotes: Type.Optional(
              Type.Union([
                Type.String({
                  description: "Notes regarding employee's SSN.<br  /> Max length: 4000",
                }),
                Type.Null(),
              ]),
            ),
            visaType: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Employee Visa type. Must match one of the system coded values.<br  /> Max length: 100',
                }),
                Type.Null(),
              ]),
            ),
            workAuthorization: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Employee work authorization. Must match one of the system coded values.<br  /> Max length: 100',
                }),
                Type.Null(),
              ]),
            ),
            workUntil: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'End date of employee work eligibility.  Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                }),
                Type.Null(),
              ]),
            ),
          },
          { additionalProperties: false, description: 'The Work Eligibility model' },
        ),
        { maxItems: 1, description: 'Add I-9 work authorization information.' },
      ),
    ),
  },
  { ref: 'stagedEmployee', additionalProperties: false, description: 'The staged employee model' },
)

export type StagedEmployee = Static<typeof StagedEmployeeSchema>

export const StateTaxSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.Union([
        Type.Number({ description: 'State tax code.<br  /> Max length: 50' }),
        Type.Null(),
      ]),
    ),
    deductionsAmount: Type.Optional(
      Type.Number({
        description:
          'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
      }),
    ),
    dependentsAmount: Type.Optional(
      Type.Number({
        description:
          'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
      }),
    ),
    exemptions: Type.Optional(
      Type.Union([
        Type.Number({ description: 'State tax exemptions value.<br  />Decimal (12,2)' }),
        Type.Null(),
      ]),
    ),
    exemptions2: Type.Optional(
      Type.Union([
        Type.Number({ description: 'State tax exemptions 2 value.<br  />Decimal (12,2)' }),
        Type.Null(),
      ]),
    ),
    filingStatus: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
        }),
        Type.Null(),
      ]),
    ),
    higherRate: Type.Optional(
      Type.Boolean({
        description:
          'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
      }),
    ),
    otherIncomeAmount: Type.Optional(
      Type.Number({
        description:
          'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
      }),
    ),
    percentage: Type.Optional(
      Type.Union([
        Type.Number({ description: 'State Tax percentage. <br  />Decimal (12,2)' }),
        Type.Null(),
      ]),
    ),
    specialCheckCalc: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br  />Max length: 10',
        }),
        Type.Null(),
      ]),
    ),
    taxCalculationCode: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
        }),
        Type.Null(),
      ]),
    ),
    taxCode: Type.Optional(
      Type.Union([
        Type.String({ description: 'State tax code.<br  /> Max length: 50' }),
        Type.Null(),
      ]),
    ),
    w4FormYear: Type.Optional(
      Type.Integer({ description: 'The state W4 form year <br  />Integer' }),
    ),
  },
  { ref: 'stateTax', additionalProperties: false, description: 'The State Tax model' },
)

export type StateTax = Static<typeof StateTaxSchema>

export const TrackingNumberResponseSchema = Type.Object(
  { trackingNumber: Type.Optional(Type.String({ description: 'The unique tracking number' })) },
  { ref: 'trackingNumberResponse', description: 'The Tracking Number Response model' },
)

export type TrackingNumberResponse = Static<typeof TrackingNumberResponseSchema>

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
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(EmployeeSchema)) } },
  description: 'Employee Model',
  required: true,
}

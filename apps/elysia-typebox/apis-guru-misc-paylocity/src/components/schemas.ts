import { t } from 'elysia'

export const AddClientSecretSchema = t.Object(
  {
    code: t.String({
      description:
        "A value sent with the 'ACTION NEEDED: Web Link API Credentials Expiring Soon.' email notification.",
    }),
  },
  { description: 'The Add Client Secret Request Model' },
)

export const AdditionalRateSchema = t.Object(
  {
    changeReason: t.Optional(
      t.Union([
        t.String({
          description:
            'Not required. If populated, must match one of the system coded values available in the Additional Rates Change Reason drop down.<br />',
        }),
        t.Null(),
      ]),
    ),
    costCenter1: t.Optional(
      t.Union([
        t.String({
          description:
            'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 1 drop down. This cell must be in a text format.<br />',
        }),
        t.Null(),
      ]),
    ),
    costCenter2: t.Optional(
      t.Union([
        t.String({
          description:
            'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 2 drop down. This cell must be in a text format.<br />',
        }),
        t.Null(),
      ]),
    ),
    costCenter3: t.Optional(
      t.Union([
        t.String({
          description:
            'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 3 drop down. This cell must be in a text format.<br />',
        }),
        t.Null(),
      ]),
    ),
    effectiveDate: t.Optional(
      t.Union([
        t.String({
          description: 'Required. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
        }),
        t.Null(),
      ]),
    ),
    endCheckDate: t.Optional(
      t.Union([
        t.String({
          description:
            'Not required. Must match one of the system coded check dates available in the Additional Rates End Check Date drop down. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
        }),
        t.Null(),
      ]),
    ),
    job: t.Optional(
      t.Union([
        t.String({
          description:
            'Not required. If populated, must match one of the system coded values available in the Additional Rates Job drop down.<br />',
        }),
        t.Null(),
      ]),
    ),
    rate: t.Optional(
      t.Union([
        t.Number({
          description: 'Required. Enter dollar amount that corresponds to the Per selection.<br />',
        }),
        t.Null(),
      ]),
    ),
    rateCode: t.Optional(
      t.Union([
        t.String({
          description:
            'Required. If populated, must match one of the system coded values available in the Additional Rates Rate Code drop down.<br />',
        }),
        t.Null(),
      ]),
    ),
    rateNotes: t.Optional(
      t.Union([t.String({ description: 'Not required.<br  />Max length: 4000<br />' }), t.Null()]),
    ),
    ratePer: t.Optional(
      t.Union([
        t.String({ description: 'Required. Valid values are HOUR or WEEK.<br />' }),
        t.Null(),
      ]),
    ),
    shift: t.Optional(
      t.Union([
        t.String({
          description:
            'Not required. If populated, must match one of the system coded values available in the Additional Rates Shift drop down.<br />',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'The additional pay rate model' },
)

export const BenefitSetupSchema = t.Object(
  {
    benefitClass: t.Optional(
      t.Union([
        t.String({
          description:
            'Benefit Class code. Values are configured in Web Pay Company > Setup > Benefits > Classes.<br  />Max length: 30',
        }),
        t.Null(),
      ]),
    ),
    benefitClassEffectiveDate: t.Optional(
      t.Union([
        t.String({
          description:
            'Date when Benefit Class takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
        }),
        t.Null(),
      ]),
    ),
    benefitSalary: t.Optional(
      t.Union([
        t.Number({ description: 'Salary used to configure benefits.<br  />Decimal(12,2)' }),
        t.Null(),
      ]),
    ),
    benefitSalaryEffectiveDate: t.Optional(
      t.Union([
        t.String({
          description:
            'Date when Benefit Salary takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
        }),
        t.Null(),
      ]),
    ),
    doNotApplyAdministrativePeriod: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Applicable only for HR Enhanced clients and Benefit Classes with ACA Employment Type of Full Time.',
        }),
        t.Null(),
      ]),
    ),
    isMeasureAcaEligibility: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Only valid for HR Enhanced clients and Benefit Classes that are ACA Employment Type of Full Time.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'The benefit setup model' },
)

export const ClientCredentialsResponseSchema = t.Object(
  {
    clientSecret: t.Optional(t.Union([t.String({ description: "The client's secret" }), t.Null()])),
    clientSecretExpirationDate: t.Optional(
      t.Union([t.String({ description: "The client's secret expiration date" }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'The Client Credentials Response Model' },
)

export const CompanyCodesSchema = t.Object(
  {
    code: t.Optional(t.Union([t.String({ description: 'Code.<br  /> Max length: 40' }), t.Null()])),
    description: t.Optional(
      t.Union([t.String({ description: 'Description. <br  /> Max length: 150' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'The Company Codes model' },
)

export const CustomFieldDefinitionSchema = t.Object(
  {
    category: t.Optional(t.String({ description: 'The custom field category.' })),
    defaultValue: t.Optional(
      t.String({ description: 'Specifies the default value of the custom field.' }),
    ),
    isRequired: t.Optional(
      t.Boolean({ description: 'Indicates whether the custom field is required.' }),
    ),
    label: t.Optional(t.String({ description: 'The custom field label.' })),
    type: t.Optional(t.String({ description: 'The custom field type.' })),
    values: t.Optional(
      t.Array(
        t.Object(
          {
            code: t.Optional(t.String({ description: 'The custom field code.' })),
            description: t.Optional(t.String({ description: 'The custom field description.' })),
          },
          { description: '' },
        ),
        { description: 'A set of values that are applicable to the custom field.' },
      ),
    ),
  },
  { description: '' },
)

export const DirectDepositSchema = t.Object(
  {
    additionalDirectDeposit: t.Optional(
      t.Array(
        t.Object(
          {
            accountNumber: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Account number, entered without special characters and spaces. <br  />Max length: 17<br />',
                }),
                t.Null(),
              ]),
            ),
            accountType: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br   />Max length: 1<br />',
                }),
                t.Null(),
              ]),
            ),
            amount: t.Optional(
              t.Union([
                t.Number({
                  description:
                    'Amount value to be deposited to the account.<br  />Decimal (12,2)<br />',
                }),
                t.Null(),
              ]),
            ),
            amountType: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Amount type to indicate the context of the amount. Common values are *F* (FLAT), *F-* (Net Minus), *P* (Percent). <br  /> Max length: 5<br />',
                }),
                t.Null(),
              ]),
            ),
            blockSpecial: t.Optional(
              t.Union([
                t.Boolean({
                  description:
                    'Indicates if direct deposit should be blocked when special check types such as Bonus are processed.<br />',
                }),
                t.Null(),
              ]),
            ),
            isSkipPreNote: t.Optional(
              t.Union([
                t.Boolean({ description: 'Indicates if account will not pre-note.<br />' }),
                t.Null(),
              ]),
            ),
            nameOnAccount: t.Optional(
              t.Union([
                t.String({
                  description:
                    "Name on the bank account. Defaults to employee's name. <br  />Max length: 30<br />",
                }),
                t.Null(),
              ]),
            ),
            preNoteDate: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
                }),
                t.Null(),
              ]),
            ),
            routingNumber: t.Optional(
              t.Union([
                t.String({
                  description:
                    'ABA Transit Routing Number, entered without dashes or spaces. <br  />Max length: 9<br />',
                }),
                t.Null(),
              ]),
            ),
          },
          { additionalProperties: false, description: 'The additional direct deposit model' },
        ),
        { description: 'Additional Direct Deposits that are not the main Direct Deposit.' },
      ),
    ),
    mainDirectDeposit: t.Optional(
      t.Object(
        {
          accountNumber: t.Optional(
            t.Union([
              t.String({
                description:
                  'Account number, entered without special characters and spaces. <br  />Max length: 17',
              }),
              t.Null(),
            ]),
          ),
          accountType: t.Optional(
            t.Union([
              t.String({
                description:
                  'Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br   />Max length: 1',
              }),
              t.Null(),
            ]),
          ),
          blockSpecial: t.Optional(
            t.Union([
              t.Boolean({
                description:
                  'Indicates if direct deposit should be blocked when special check types such as Bonus are processed.<br />',
              }),
              t.Null(),
            ]),
          ),
          isSkipPreNote: t.Optional(
            t.Union([
              t.Boolean({ description: 'Indicates if account will not pre-note.' }),
              t.Null(),
            ]),
          ),
          nameOnAccount: t.Optional(
            t.Union([
              t.String({
                description:
                  "Name on the bank account. Defaults to employee's name. <br  />Max length: 30<br />",
              }),
              t.Null(),
            ]),
          ),
          preNoteDate: t.Optional(
            t.Union([
              t.String({
                description:
                  'Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
              }),
              t.Null(),
            ]),
          ),
          routingNumber: t.Optional(
            t.Union([
              t.String({
                description:
                  'ABA Transit Routing Number, entered without dashes or spaces. <br  />Max length: 9',
              }),
              t.Null(),
            ]),
          ),
        },
        { additionalProperties: false, description: 'The main Direct Deposit account.' },
      ),
    ),
  },
  { additionalProperties: false, description: 'The Direct Deposit model' },
)

export const EarningSchema = t.Object(
  {
    agency: t.Optional(
      t.Union([
        t.String({
          description:
            'Third-party agency associated with earning. Must match Company setup.<br  />Max length: 10',
        }),
        t.Null(),
      ]),
    ),
    amount: t.Optional(
      t.Union([
        t.Number({
          description:
            'Value that matches CalculationCode to add to gross wages. For percentage (%), enter whole number (10 = 10%).  <br  />Decimal(12,2)',
        }),
        t.Null(),
      ]),
    ),
    annualMaximum: t.Optional(
      t.Union([
        t.Number({
          description:
            'Year to Date dollar amount not to be exceeded for an earning in the calendar year. Used only with company driven maximums. <br  />Decimal(12,2)',
        }),
        t.Null(),
      ]),
    ),
    calculationCode: t.Optional(
      t.Union([
        t.String({
          description:
            'Defines how earnings are calculated. Common values are *% (percentage of gross), flat (flat dollar amount)*. Defaulted to the Company setup calcCode for earning. <br  />Max length: 20',
        }),
        t.Null(),
      ]),
    ),
    costCenter1: t.Optional(
      t.Union([
        t.String({
          description:
            'Cost Center associated with earning. Must match Company setup.<br  /> Max length: 10',
        }),
        t.Null(),
      ]),
    ),
    costCenter2: t.Optional(
      t.Union([
        t.String({
          description:
            'Cost Center associated with earning. Must match Company setup.<br  /> Max length: 10',
        }),
        t.Null(),
      ]),
    ),
    costCenter3: t.Optional(
      t.Union([
        t.String({
          description:
            'Cost Center associated with earning. Must match Company setup.<br  /> Max length: 10',
        }),
        t.Null(),
      ]),
    ),
    earningCode: t.Union([
      t.String({ description: 'Earning code. Must match Company setup. <br  />Max length: 10' }),
      t.Null(),
    ]),
    effectiveDate: t.Optional(
      t.Union([
        t.String({
          description:
            'Date earning is active. Defaulted to run date or check date based on Company setup. Common formats are MM-DD-CCYY, CCYY-MM-DD.',
        }),
        t.Null(),
      ]),
    ),
    endDate: t.Optional(
      t.Union([
        t.String({
          description: 'Stop date of an earning. Common formats are MM-DD-CCYY, CCYY-MM-DD.',
        }),
        t.Null(),
      ]),
    ),
    frequency: t.Optional(
      t.Union([
        t.String({
          description:
            'Needed if earning is applied differently from the payroll frequency (one time earning for example).<br  /> Max length: 5',
        }),
        t.Null(),
      ]),
    ),
    goal: t.Optional(
      t.Union([
        t.Number({
          description:
            'Dollar amount. The employee earning will stop when the goal amount is reached.<br  /> Decimal(12,2)',
        }),
        t.Null(),
      ]),
    ),
    hoursOrUnits: t.Optional(
      t.Union([
        t.Number({
          description:
            'The value is used in conjunction with the Rate field. When entering Group Term Life Insurance (GTL), it should contain the full amount of the group term life insurance policy. <br  /> Decimal(12,2)',
        }),
        t.Null(),
      ]),
    ),
    isSelfInsured: t.Optional(
      t.Union([
        t.Boolean({
          description: 'Used for ACA. If not entered, defaulted to Company earning setup.',
        }),
        t.Null(),
      ]),
    ),
    jobCode: t.Optional(
      t.Union([
        t.String({
          description:
            'Job code associated with earnings. Must match Company setup.<br  /> Max length: 20',
        }),
        t.Null(),
      ]),
    ),
    miscellaneousInfo: t.Optional(
      t.Union([
        t.String({
          description:
            'Information to print on the check stub if agency is set up for this earning. <br  />Max length: 50',
        }),
        t.Null(),
      ]),
    ),
    paidTowardsGoal: t.Optional(
      t.Union([
        t.Number({
          description: 'Amount already paid to employee toward goal. <br  /> Decimal(12,2)',
        }),
        t.Null(),
      ]),
    ),
    payPeriodMaximum: t.Optional(
      t.Union([
        t.Number({
          description: 'Maximum amount of the earning on a single paycheck. <br  /> Decimal(12,2)',
        }),
        t.Null(),
      ]),
    ),
    payPeriodMinimum: t.Optional(
      t.Union([
        t.Number({
          description: 'Minimum amount of the earning on a single paycheck. <br  /> Decimal(12,2)',
        }),
        t.Null(),
      ]),
    ),
    rate: t.Optional(
      t.Union([
        t.Number({
          description:
            'Rate is used in conjunction with the hoursOrUnits field. <br  /> Decimal(12,2)',
        }),
        t.Null(),
      ]),
    ),
    rateCode: t.Optional(
      t.Union([
        t.String({
          description:
            'Rate Code applies to additional pay rates entered for an employee. Must match Company setup. <br  /> Max length: 10',
        }),
        t.Null(),
      ]),
    ),
    startDate: t.Union([
      t.String({
        description:
          'Start date of an earning based on payroll calendar. Common formats are MM-DD-CCYY, CCYY-MM-DD.',
      }),
      t.Null(),
    ]),
  },
  { additionalProperties: false, description: 'The employee earning model' },
)

export const EmergencyContactSchema = t.Object(
  {
    address1: t.Optional(t.Union([t.String({ description: '1st address line.' }), t.Null()])),
    address2: t.Optional(t.Union([t.String({ description: '2nd address line.' }), t.Null()])),
    city: t.Optional(t.Union([t.String({ description: 'City.' }), t.Null()])),
    country: t.Optional(t.Union([t.String({ description: 'County.' }), t.Null()])),
    county: t.Optional(
      t.Union([
        t.String({
          description:
            'Country.  Must be a valid 3 character country code.  Common values are *USA* (United States), *CAN* (Canada).',
        }),
        t.Null(),
      ]),
    ),
    email: t.Optional(
      t.Union([
        t.String({ description: 'Contact email.  Must be valid email address format.' }),
        t.Null(),
      ]),
    ),
    firstName: t.Union([
      t.String({ description: 'Required. Contact first name. <br  />Max length: 40' }),
      t.Null(),
    ]),
    homePhone: t.Optional(
      t.Union([
        t.String({
          description:
            'Contact Home Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
        }),
        t.Null(),
      ]),
    ),
    lastName: t.Union([
      t.String({ description: 'Required. Contact last name. <br  />Max length: 40' }),
      t.Null(),
    ]),
    mobilePhone: t.Optional(
      t.Union([
        t.String({
          description:
            'Contact Mobile Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
        }),
        t.Null(),
      ]),
    ),
    notes: t.Optional(
      t.Union([t.String({ description: 'Notes. <br  />Max length: 1000' }), t.Null()]),
    ),
    pager: t.Optional(
      t.Union([
        t.String({
          description:
            'Contact Pager.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
        }),
        t.Null(),
      ]),
    ),
    primaryPhone: t.Optional(
      t.Union([
        t.String({
          description:
            'Required. Contact primary phone type.  Must match Company setup.  Valid  values are H (Home), M (Mobile), P (Pager), W (Work)',
        }),
        t.Null(),
      ]),
    ),
    priority: t.Optional(
      t.Union([
        t.String({
          description:
            'Required. Contact priority. Valid values are *P* (Primary) or *S* (Secondary).',
        }),
        t.Null(),
      ]),
    ),
    relationship: t.Optional(
      t.Union([
        t.String({
          description:
            'Required. Contact relationship.  Must match Company setup.  Common values are Spouse, Mother, Father.',
        }),
        t.Null(),
      ]),
    ),
    state: t.Optional(
      t.Union([
        t.String({
          description:
            'State or Province.  If U.S. address, must be valid 2 character state code.  Common values are *IL* (Illinois), *CA* (California).',
        }),
        t.Null(),
      ]),
    ),
    syncEmployeeInfo: t.Optional(t.Boolean({ description: 'Valid values are *true* or *false*.' })),
    workExtension: t.Optional(t.Union([t.String({ description: 'Work Extension.' }), t.Null()])),
    workPhone: t.Optional(
      t.Union([
        t.String({
          description:
            'Contact Work Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
        }),
        t.Null(),
      ]),
    ),
    zip: t.Optional(
      t.Union([
        t.String({ description: 'Postal code.  If U.S. address, must be a valid zip code.' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'The emergency contact model' },
)

export const EmployeeSchema = t.Object(
  {
    additionalDirectDeposit: t.Optional(
      t.Array(
        t.Object(
          {
            accountNumber: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Account number, entered without special characters and spaces. <br  />Max length: 17<br />',
                }),
                t.Null(),
              ]),
            ),
            accountType: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br   />Max length: 1<br />',
                }),
                t.Null(),
              ]),
            ),
            amount: t.Optional(
              t.Union([
                t.Number({
                  description:
                    'Amount value to be deposited to the account.<br  />Decimal (12,2)<br />',
                }),
                t.Null(),
              ]),
            ),
            amountType: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Amount type to indicate the context of the amount. Common values are *F* (FLAT), *F-* (Net Minus), *P* (Percent). <br  /> Max length: 5<br />',
                }),
                t.Null(),
              ]),
            ),
            blockSpecial: t.Optional(
              t.Union([
                t.Boolean({
                  description:
                    'Indicates if direct deposit should be blocked when special check types such as Bonus are processed.<br />',
                }),
                t.Null(),
              ]),
            ),
            isSkipPreNote: t.Optional(
              t.Union([
                t.Boolean({ description: 'Indicates if account will not pre-note.<br />' }),
                t.Null(),
              ]),
            ),
            nameOnAccount: t.Optional(
              t.Union([
                t.String({
                  description:
                    "Name on the bank account. Defaults to employee's name. <br  />Max length: 30<br />",
                }),
                t.Null(),
              ]),
            ),
            preNoteDate: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
                }),
                t.Null(),
              ]),
            ),
            routingNumber: t.Optional(
              t.Union([
                t.String({
                  description:
                    'ABA Transit Routing Number, entered without dashes or spaces. <br  />Max length: 9<br />',
                }),
                t.Null(),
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
    additionalRate: t.Optional(
      t.Array(
        t.Object(
          {
            changeReason: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Not required. If populated, must match one of the system coded values available in the Additional Rates Change Reason drop down.<br />',
                }),
                t.Null(),
              ]),
            ),
            costCenter1: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 1 drop down. This cell must be in a text format.<br />',
                }),
                t.Null(),
              ]),
            ),
            costCenter2: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 2 drop down. This cell must be in a text format.<br />',
                }),
                t.Null(),
              ]),
            ),
            costCenter3: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 3 drop down. This cell must be in a text format.<br />',
                }),
                t.Null(),
              ]),
            ),
            effectiveDate: t.Optional(
              t.Union([
                t.String({
                  description: 'Required. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
                }),
                t.Null(),
              ]),
            ),
            endCheckDate: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Not required. Must match one of the system coded check dates available in the Additional Rates End Check Date drop down. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
                }),
                t.Null(),
              ]),
            ),
            job: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Not required. If populated, must match one of the system coded values available in the Additional Rates Job drop down.<br />',
                }),
                t.Null(),
              ]),
            ),
            rate: t.Optional(
              t.Union([
                t.Number({
                  description:
                    'Required. Enter dollar amount that corresponds to the Per selection.<br />',
                }),
                t.Null(),
              ]),
            ),
            rateCode: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Required. If populated, must match one of the system coded values available in the Additional Rates Rate Code drop down.<br />',
                }),
                t.Null(),
              ]),
            ),
            rateNotes: t.Optional(
              t.Union([
                t.String({ description: 'Not required.<br  />Max length: 4000<br />' }),
                t.Null(),
              ]),
            ),
            ratePer: t.Optional(
              t.Union([
                t.String({ description: 'Required. Valid values are HOUR or WEEK.<br />' }),
                t.Null(),
              ]),
            ),
            shift: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Not required. If populated, must match one of the system coded values available in the Additional Rates Shift drop down.<br />',
                }),
                t.Null(),
              ]),
            ),
          },
          { additionalProperties: false, description: 'The additional pay rate model' },
        ),
        { description: 'Add Additional Rates.' },
      ),
    ),
    benefitSetup: t.Optional(
      t.Object(
        {
          benefitClass: t.Optional(
            t.Union([
              t.String({
                description:
                  'Benefit Class code. Values are configured in Web Pay Company > Setup > Benefits > Classes.<br  />Max length: 30',
              }),
              t.Null(),
            ]),
          ),
          benefitClassEffectiveDate: t.Optional(
            t.Union([
              t.String({
                description:
                  'Date when Benefit Class takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
              }),
              t.Null(),
            ]),
          ),
          benefitSalary: t.Optional(
            t.Union([
              t.Number({ description: 'Salary used to configure benefits.<br  />Decimal(12,2)' }),
              t.Null(),
            ]),
          ),
          benefitSalaryEffectiveDate: t.Optional(
            t.Union([
              t.String({
                description:
                  'Date when Benefit Salary takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
              }),
              t.Null(),
            ]),
          ),
          doNotApplyAdministrativePeriod: t.Optional(
            t.Union([
              t.Boolean({
                description:
                  'Applicable only for HR Enhanced clients and Benefit Classes with ACA Employment Type of Full Time.',
              }),
              t.Null(),
            ]),
          ),
          isMeasureAcaEligibility: t.Optional(
            t.Union([
              t.Boolean({
                description:
                  'Only valid for HR Enhanced clients and Benefit Classes that are ACA Employment Type of Full Time.',
              }),
              t.Null(),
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
    birthDate: t.Optional(
      t.Union([
        t.String({
          description: 'Employee birthdate. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
        }),
        t.Null(),
      ]),
    ),
    coEmpCode: t.Optional(
      t.Union([
        t.String({ description: 'Unique idenifier for SSO.<br  />Max length: 20' }),
        t.Null(),
      ]),
    ),
    companyFEIN: t.Optional(
      t.Union([
        t.String({
          description:
            'Company FEIN as defined in Web Pay, applicable with GET requests only.<br  /> Max length: 20',
        }),
        t.Null(),
      ]),
    ),
    companyName: t.Optional(
      t.Union([
        t.String({
          description:
            'Company name as defined in Web Pay, applicable with GET requests only.<br  /> Max length: 50',
        }),
        t.Null(),
      ]),
    ),
    currency: t.Optional(
      t.Union([
        t.String({ description: 'Employee is paid in this currency. <br  />Max length: 30' }),
        t.Null(),
      ]),
    ),
    customBooleanFields: t.Optional(
      t.Array(
        t.Object(
          {
            category: t.Literal('PayrollAndHR', {
              description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
            }),
            label: t.Union([
              t.String({
                description:
                  'The custom field label whose value is to be added/updated. Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
              }),
              t.Null(),
            ]),
            value: t.Union([
              t.Boolean({ description: 'The custom boolean field value.' }),
              t.Null(),
            ]),
          },
          { additionalProperties: false, description: '' },
        ),
        { maxItems: 8, description: 'Up to 8 custom fields of boolean (checkbox) type value.' },
      ),
    ),
    customDateFields: t.Optional(
      t.Array(
        t.Object(
          {
            category: t.Literal('PayrollAndHR', {
              description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
            }),
            label: t.Union([
              t.String({
                description:
                  'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
              }),
              t.Null(),
            ]),
            value: t.Union([
              t.String({
                description:
                  'The custom date field value.  Common formats include MM-DD-CCYY, CCYY-MM-DD.',
              }),
              t.Null(),
            ]),
          },
          { additionalProperties: false, description: '' },
        ),
        { maxItems: 8, description: 'Up to 8 custom fields of the date type value.' },
      ),
    ),
    customDropDownFields: t.Optional(
      t.Array(
        t.Object(
          {
            category: t.Literal('PayrollAndHR', {
              description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
            }),
            label: t.Union([
              t.String({
                description:
                  'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
              }),
              t.Null(),
            ]),
            value: t.Union([
              t.String({
                description:
                  'The custom dropdown field value.  Values are configured in Web Pay Company > Setup > List Values > Lookup Values > Custom Fields: PayrollAndHR.  Max length: 10.',
              }),
              t.Null(),
            ]),
          },
          { additionalProperties: false, description: '' },
        ),
        { maxItems: 8, description: 'Up to 8 custom fields of the dropdown type value.' },
      ),
    ),
    customNumberFields: t.Optional(
      t.Array(
        t.Object(
          {
            category: t.Literal('PayrollAndHR', {
              description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
            }),
            label: t.Union([
              t.String({
                description:
                  'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
              }),
              t.Null(),
            ]),
            value: t.Union([
              t.Number({ description: 'The custom number field value.  Decimal (18,6).' }),
              t.Null(),
            ]),
          },
          { additionalProperties: false, description: '' },
        ),
        { maxItems: 8, description: 'Up to 8 custom fields of numeric type value.' },
      ),
    ),
    customTextFields: t.Optional(
      t.Array(
        t.Object(
          {
            category: t.Literal('PayrollAndHR', {
              description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
            }),
            label: t.Union([
              t.String({
                description:
                  'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
              }),
              t.Null(),
            ]),
            value: t.Union([
              t.String({ description: 'The custom text field value.  Max length: 255.' }),
              t.Null(),
            ]),
          },
          { additionalProperties: false, description: '' },
        ),
        { maxItems: 8, description: 'Up to 8 custom fields of text type value.' },
      ),
    ),
    departmentPosition: t.Optional(
      t.Object(
        {
          changeReason: t.Optional(
            t.Union([
              t.String({
                description:
                  'Employee department/position change reason. Must match Company setup. <br  />Max length: 15',
              }),
              t.Null(),
            ]),
          ),
          clockBadgeNumber: t.Optional(
            t.Union([
              t.String({
                description:
                  'Employee clock badge number. Defaults to employeeId. <br  />Max length: 10',
              }),
              t.Null(),
            ]),
          ),
          costCenter1: t.Optional(
            t.Union([
              t.String({
                description:
                  'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
              }),
              t.Null(),
            ]),
          ),
          costCenter2: t.Optional(
            t.Union([
              t.String({
                description:
                  'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
              }),
              t.Null(),
            ]),
          ),
          costCenter3: t.Optional(
            t.Union([
              t.String({
                description:
                  'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
              }),
              t.Null(),
            ]),
          ),
          effectiveDate: t.Optional(
            t.Union([
              t.String({
                description:
                  'The date the position takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
              }),
              t.Null(),
            ]),
          ),
          employeeType: t.Optional(
            t.Union([
              t.String({
                description:
                  'Employee current employment type. Common values *RFT (Regular Full Time), RPT (Regular Part Time), SNL (Seasonal), TFT (Temporary Full Time), TPT (Temporary Part Time)*. <br  />Max length: 10',
              }),
              t.Null(),
            ]),
          ),
          equalEmploymentOpportunityClass: t.Optional(
            t.Union([
              t.String({
                description:
                  'Values are configured in Company > Setup > HR > EEO Classes.<br  /> Max length: 10',
              }),
              t.Null(),
            ]),
          ),
          isMinimumWageExempt: t.Optional(
            t.Union([
              t.Boolean({ description: 'Indicates if employee is exempt from minimum wage.' }),
              t.Null(),
            ]),
          ),
          isOvertimeExempt: t.Optional(
            t.Union([
              t.Boolean({ description: 'Indicates if employee is exempt from overtime.' }),
              t.Null(),
            ]),
          ),
          isSupervisorReviewer: t.Optional(
            t.Union([
              t.Boolean({ description: 'Indicates if employee is a supervisor or reviewer.' }),
              t.Null(),
            ]),
          ),
          isUnionDuesCollected: t.Optional(
            t.Union([
              t.Boolean({ description: 'Indicates if union dues are collected.' }),
              t.Null(),
            ]),
          ),
          isUnionInitiationCollected: t.Optional(
            t.Union([
              t.Boolean({ description: 'Indicates if initiations fees are collected.' }),
              t.Null(),
            ]),
          ),
          jobTitle: t.Optional(
            t.Union([
              t.String({ description: 'Employee current job title. <br  />Max length: 50' }),
              t.Null(),
            ]),
          ),
          payGroup: t.Optional(
            t.Union([
              t.String({
                description: 'Employee pay group. Must match Company setup. <br  /> Max length: 20',
              }),
              t.Null(),
            ]),
          ),
          positionCode: t.Optional(
            t.Union([
              t.String({
                description:
                  'Employee position code. Must match Company setup.<br  />Max length: 20',
              }),
              t.Null(),
            ]),
          ),
          reviewerCompanyNumber: t.Optional(
            t.Union([
              t.String({ description: 'Company number of reviewer.<br />Max length: 9' }),
              t.Null(),
            ]),
          ),
          reviewerEmployeeId: t.Optional(
            t.Union([
              t.String({ description: 'Employee id of the reviewer.<br />Max length: 10' }),
              t.Null(),
            ]),
          ),
          shift: t.Optional(
            t.Union([
              t.String({ description: 'Employee work shift.<br  />Max length: 255' }),
              t.Null(),
            ]),
          ),
          supervisorCompanyNumber: t.Optional(
            t.Union([
              t.String({
                description:
                  "Supervisor's company number. Defaults to employee company number.<br  />Max length: 9",
              }),
              t.Null(),
            ]),
          ),
          supervisorEmployeeId: t.Optional(
            t.Union([
              t.String({ description: 'EmployeeId of the supervisor. <br  />Max length: 10' }),
              t.Null(),
            ]),
          ),
          tipped: t.Optional(
            t.Union([t.String({ description: 'Indicates if employee receives tips.' }), t.Null()]),
          ),
          unionAffiliationDate: t.Optional(
            t.Union([
              t.String({
                description:
                  'Employee union affiliation effective date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
              }),
              t.Null(),
            ]),
          ),
          unionCode: t.Optional(
            t.Union([
              t.String({
                description: 'Employee union code. Must match Company setup. <br  />Max length: 10',
              }),
              t.Null(),
            ]),
          ),
          unionPosition: t.Optional(
            t.Union([
              t.String({
                description:
                  'Employee union position. Must match Company setup. <br  />Max length: 30',
              }),
              t.Null(),
            ]),
          ),
          workersCompensation: t.Optional(
            t.Union([
              t.String({
                description:
                  'Employee worker compensation code. Must match Company setup.<br  /> Max length: 10',
              }),
              t.Null(),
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
    disabilityDescription: t.Optional(
      t.Union([
        t.String({ description: 'Indicates if employee has disability status.' }),
        t.Null(),
      ]),
    ),
    emergencyContacts: t.Optional(
      t.Array(
        t.Object(
          {
            address1: t.Optional(
              t.Union([t.String({ description: '1st address line.' }), t.Null()]),
            ),
            address2: t.Optional(
              t.Union([t.String({ description: '2nd address line.' }), t.Null()]),
            ),
            city: t.Optional(t.Union([t.String({ description: 'City.' }), t.Null()])),
            country: t.Optional(t.Union([t.String({ description: 'County.' }), t.Null()])),
            county: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Country.  Must be a valid 3 character country code.  Common values are *USA* (United States), *CAN* (Canada).',
                }),
                t.Null(),
              ]),
            ),
            email: t.Optional(
              t.Union([
                t.String({ description: 'Contact email.  Must be valid email address format.' }),
                t.Null(),
              ]),
            ),
            firstName: t.Union([
              t.String({ description: 'Required. Contact first name. <br  />Max length: 40' }),
              t.Null(),
            ]),
            homePhone: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Contact Home Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
                }),
                t.Null(),
              ]),
            ),
            lastName: t.Union([
              t.String({ description: 'Required. Contact last name. <br  />Max length: 40' }),
              t.Null(),
            ]),
            mobilePhone: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Contact Mobile Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
                }),
                t.Null(),
              ]),
            ),
            notes: t.Optional(
              t.Union([t.String({ description: 'Notes. <br  />Max length: 1000' }), t.Null()]),
            ),
            pager: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Contact Pager.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
                }),
                t.Null(),
              ]),
            ),
            primaryPhone: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Required. Contact primary phone type.  Must match Company setup.  Valid  values are H (Home), M (Mobile), P (Pager), W (Work)',
                }),
                t.Null(),
              ]),
            ),
            priority: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Required. Contact priority. Valid values are *P* (Primary) or *S* (Secondary).',
                }),
                t.Null(),
              ]),
            ),
            relationship: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Required. Contact relationship.  Must match Company setup.  Common values are Spouse, Mother, Father.',
                }),
                t.Null(),
              ]),
            ),
            state: t.Optional(
              t.Union([
                t.String({
                  description:
                    'State or Province.  If U.S. address, must be valid 2 character state code.  Common values are *IL* (Illinois), *CA* (California).',
                }),
                t.Null(),
              ]),
            ),
            syncEmployeeInfo: t.Optional(
              t.Boolean({ description: 'Valid values are *true* or *false*.' }),
            ),
            workExtension: t.Optional(
              t.Union([t.String({ description: 'Work Extension.' }), t.Null()]),
            ),
            workPhone: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Contact Work Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
                }),
                t.Null(),
              ]),
            ),
            zip: t.Optional(
              t.Union([
                t.String({
                  description: 'Postal code.  If U.S. address, must be a valid zip code.',
                }),
                t.Null(),
              ]),
            ),
          },
          { additionalProperties: false, description: 'The emergency contact model' },
        ),
        { description: 'Add or update Emergency Contacts.' },
      ),
    ),
    employeeId: t.Optional(
      t.Union([
        t.String({
          description:
            'Leave blank to have Web Pay automatically assign the next available employee ID.<br  />Max length: 9',
        }),
        t.Null(),
      ]),
    ),
    ethnicity: t.Optional(
      t.Union([t.String({ description: 'Employee ethnicity.<br  /> Max length: 10' }), t.Null()]),
    ),
    federalTax: t.Optional(
      t.Object(
        {
          amount: t.Optional(
            t.Union([t.Number({ description: 'Tax amount. <br  />Decimal (12,2)' }), t.Null()]),
          ),
          deductionsAmount: t.Optional(
            t.Number({
              description:
                'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
            }),
          ),
          dependentsAmount: t.Optional(
            t.Number({
              description:
                'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
            }),
          ),
          exemptions: t.Optional(
            t.Union([
              t.Number({ description: 'Federal tax exemptions value. <br  />Decimal (12,2)' }),
              t.Null(),
            ]),
          ),
          filingStatus: t.Optional(
            t.Union([
              t.String({
                description:
                  'Employee federal filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
              }),
              t.Null(),
            ]),
          ),
          higherRate: t.Optional(
            t.Boolean({
              description:
                'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
            }),
          ),
          otherIncomeAmount: t.Optional(
            t.Number({
              description:
                'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
            }),
          ),
          percentage: t.Optional(
            t.Union([t.Number({ description: 'Tax percentage. <br  />Decimal (12,2)' }), t.Null()]),
          ),
          taxCalculationCode: t.Optional(
            t.Union([
              t.String({
                description:
                  'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
              }),
              t.Null(),
            ]),
          ),
          w4FormYear: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The federal W4 form year <br  />Integer',
            }),
          ),
        },
        {
          additionalProperties: false,
          description:
            'Add or update federal tax amount type (taxCalculationCode), amount or percentage, filing status, and exemptions.',
        },
      ),
    ),
    firstName: t.Optional(
      t.Union([t.String({ description: 'Employee first name. <br  />Max length: 40' }), t.Null()]),
    ),
    gender: t.Optional(
      t.Union([
        t.String({
          description:
            'Employee gender. Common values *M* (Male), *F* (Female). <br  />Max length: 1',
        }),
        t.Null(),
      ]),
    ),
    homeAddress: t.Optional(
      t.Object(
        {
          address1: t.Optional(
            t.Union([
              t.String({ description: '1st address line.<br  /> Max length: 40' }),
              t.Null(),
            ]),
          ),
          address2: t.Optional(
            t.Union([
              t.String({ description: '2nd address line. <br  /> Max length: 40' }),
              t.Null(),
            ]),
          ),
          city: t.Optional(
            t.Union([t.String({ description: 'City.<br  /> Max length: 40' }), t.Null()]),
          ),
          country: t.Optional(
            t.Union([t.String({ description: 'Country.<br  /> Max length: 30' }), t.Null()]),
          ),
          county: t.Optional(
            t.Union([t.String({ description: 'County.<br  /> Max length: 30' }), t.Null()]),
          ),
          emailAddress: t.Optional(
            t.Union([t.String({ description: 'Email. <br  />Max length: 50' }), t.Null()]),
          ),
          mobilePhone: t.Optional(
            t.Union([
              t.String({ description: 'Mobile phone number.<br  /> Max length: 20' }),
              t.Null(),
            ]),
          ),
          phone: t.Optional(
            t.Union([t.String({ description: 'Phone number.<br  /> Max length: 20' }), t.Null()]),
          ),
          postalCode: t.Optional(
            t.Union([t.String({ description: 'Postal code.<br  /> Max length: 10' }), t.Null()]),
          ),
          state: t.Optional(
            t.Union([
              t.String({ description: 'State or province.<br  /> Max length: 2' }),
              t.Null(),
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
    isHighlyCompensated: t.Optional(
      t.Boolean({
        description: 'Indicates if employee meets the highly compensated employee criteria.',
      }),
    ),
    isSmoker: t.Optional(t.Boolean({ description: 'Indicates if employee is a smoker.' })),
    lastName: t.Optional(
      t.Union([t.String({ description: 'Employee last name. <br  />Max length: 40' }), t.Null()]),
    ),
    localTax: t.Optional(
      t.Array(
        t.Object(
          {
            exemptions: t.Optional(
              t.Union([
                t.Number({ description: 'Local tax exemptions value.<br  />Decimal (12,2)' }),
                t.Null(),
              ]),
            ),
            exemptions2: t.Optional(
              t.Union([
                t.Number({ description: 'Local tax exemptions 2 value.<br  />Decimal (12,2)' }),
                t.Null(),
              ]),
            ),
            filingStatus: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Employee local tax filing status. Must match specific local tax setup. <br  /> Max length: 50',
                }),
                t.Null(),
              ]),
            ),
            residentPSD: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Resident PSD (political subdivision code) applicable in PA. Must match Company setup.<br  /> Max length: 9',
                }),
                t.Null(),
              ]),
            ),
            taxCode: t.Optional(
              t.Union([
                t.String({ description: 'Local tax code.<br  />Max length: 50' }),
                t.Null(),
              ]),
            ),
            workPSD: t.Optional(
              t.Union([
                t.String({
                  description: 'Work location PSD. Must match Company setup. <br  /> Max length: 9',
                }),
                t.Null(),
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
    mainDirectDeposit: t.Optional(
      t.Object(
        {
          accountNumber: t.Optional(
            t.Union([
              t.String({
                description:
                  'Account number, entered without special characters and spaces. <br  />Max length: 17',
              }),
              t.Null(),
            ]),
          ),
          accountType: t.Optional(
            t.Union([
              t.String({
                description:
                  'Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br   />Max length: 1',
              }),
              t.Null(),
            ]),
          ),
          blockSpecial: t.Optional(
            t.Union([
              t.Boolean({
                description:
                  'Indicates if direct deposit should be blocked when special check types such as Bonus are processed.<br />',
              }),
              t.Null(),
            ]),
          ),
          isSkipPreNote: t.Optional(
            t.Union([
              t.Boolean({ description: 'Indicates if account will not pre-note.' }),
              t.Null(),
            ]),
          ),
          nameOnAccount: t.Optional(
            t.Union([
              t.String({
                description:
                  "Name on the bank account. Defaults to employee's name. <br  />Max length: 30<br />",
              }),
              t.Null(),
            ]),
          ),
          preNoteDate: t.Optional(
            t.Union([
              t.String({
                description:
                  'Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
              }),
              t.Null(),
            ]),
          ),
          routingNumber: t.Optional(
            t.Union([
              t.String({
                description:
                  'ABA Transit Routing Number, entered without dashes or spaces. <br  />Max length: 9',
              }),
              t.Null(),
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
    maritalStatus: t.Optional(
      t.Union([
        t.String({
          description:
            'Employee marital status. Common values *D (Divorced), M (Married), S (Single), W (Widowed)*. <br  />Max length: 10',
        }),
        t.Null(),
      ]),
    ),
    middleName: t.Optional(
      t.Union([t.String({ description: 'Employee middle name.<br  /> Max length: 20' }), t.Null()]),
    ),
    nonPrimaryStateTax: t.Optional(
      t.Object(
        {
          amount: t.Optional(
            t.Union([t.Number({ description: 'State tax code.<br  /> Max length: 50' }), t.Null()]),
          ),
          deductionsAmount: t.Optional(
            t.Number({
              description:
                'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
            }),
          ),
          dependentsAmount: t.Optional(
            t.Number({
              description:
                'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
            }),
          ),
          exemptions: t.Optional(
            t.Union([
              t.Number({ description: 'State tax exemptions value.<br  />Decimal (12,2)' }),
              t.Null(),
            ]),
          ),
          exemptions2: t.Optional(
            t.Union([
              t.Number({ description: 'State tax exemptions 2 value.<br  />Decimal (12,2)' }),
              t.Null(),
            ]),
          ),
          filingStatus: t.Optional(
            t.Union([
              t.String({
                description:
                  'Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
              }),
              t.Null(),
            ]),
          ),
          higherRate: t.Optional(
            t.Boolean({
              description:
                'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
            }),
          ),
          otherIncomeAmount: t.Optional(
            t.Number({
              description:
                'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
            }),
          ),
          percentage: t.Optional(
            t.Union([
              t.Number({ description: 'State Tax percentage. <br  />Decimal (12,2)' }),
              t.Null(),
            ]),
          ),
          reciprocityCode: t.Optional(
            t.Union([
              t.String({
                description: 'Non-primary state tax reciprocity code.<br  /> Max length: 50',
              }),
              t.Null(),
            ]),
          ),
          specialCheckCalc: t.Optional(
            t.Union([
              t.String({
                description:
                  'Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br  />Max length: 10',
              }),
              t.Null(),
            ]),
          ),
          taxCalculationCode: t.Optional(
            t.Union([
              t.String({
                description:
                  'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
              }),
              t.Null(),
            ]),
          ),
          taxCode: t.Optional(
            t.Union([t.String({ description: 'State tax code.<br  /> Max length: 50' }), t.Null()]),
          ),
          w4FormYear: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The state W4 form year <br  />Integer',
            }),
          ),
        },
        {
          additionalProperties: false,
          description:
            'Add or update non-primary state tax code, amount type (taxCalculationCode), amount or percentage, filing status, exemptions, supplemental check (specialCheckCalc), and reciprocity code information.',
        },
      ),
    ),
    ownerPercent: t.Optional(
      t.Union([
        t.Number({
          description:
            "Percentage of employee's ownership in the company, entered as a whole number. <br  /> Decimal (12,2)",
        }),
        t.Null(),
      ]),
    ),
    preferredName: t.Optional(
      t.Union([
        t.String({ description: 'Employee preferred display name.<br  /> Max length: 20' }),
        t.Null(),
      ]),
    ),
    primaryPayRate: t.Optional(
      t.Object(
        {
          annualSalary: t.Optional(
            t.Union([
              t.Number({ description: 'Employee annual salary.<br />Decimal (12,6)' }),
              t.Null(),
            ]),
          ),
          baseRate: t.Optional(
            t.Union([
              t.Number({
                description: 'Employee base rate, used for Hourly employees. <br  />Decimal (12,6)',
              }),
              t.Null(),
            ]),
          ),
          beginCheckDate: t.Optional(
            t.Union([
              t.String({
                description:
                  'The date of the first check on which the new pay rate will appear. This value is only applicable when updating an existing employee. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
              }),
              t.Null(),
            ]),
          ),
          changeReason: t.Optional(
            t.Union([
              t.String({ description: 'Pay rate change reason.<br  /> Max length: 30' }),
              t.Null(),
            ]),
          ),
          defaultHours: t.Optional(
            t.Union([
              t.Number({
                description:
                  'Employee default hours consistently worked. If autoPayType is set to D, employee will be paid hourly base rate for the defaultHours. <br  />Decimal (12,2)',
              }),
              t.Null(),
            ]),
          ),
          effectiveDate: t.Optional(
            t.Union([
              t.String({
                description:
                  "The date the employee's pay rate takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.",
              }),
              t.Null(),
            ]),
          ),
          isAutoPay: t.Optional(
            t.Union([
              t.Boolean({
                description:
                  'If set to *True*, employee will be paid automatically using deafultHours.',
              }),
              t.Null(),
            ]),
          ),
          payFrequency: t.Optional(
            t.Union([
              t.String({
                description:
                  'Employee current pay frequency. Common values are *A (Annual), B (Bi-Weekly), D (Daily), M (Monthly), S (Semi-Monthly), Q (Quarterly), W (Weekly)*. <br  />Max length: 5',
              }),
              t.Null(),
            ]),
          ),
          payGrade: t.Optional(
            t.Union([
              t.String({
                description: 'Employee pay grade. Must match Company setup. <br  /> Max length: 10',
              }),
              t.Null(),
            ]),
          ),
          payRateNote: t.Optional(
            t.Union([
              t.String({
                description: 'Pay rate notes regarding employee.<br  /> Max length: 250',
              }),
              t.Null(),
            ]),
          ),
          payType: t.Optional(
            t.Union([
              t.String({
                description:
                  'Employee pay type (rate code). Valid values are *Hourly* or *Salary*. <br  />Max length: 10',
              }),
              t.Null(),
            ]),
          ),
          ratePer: t.Optional(
            t.Union([
              t.String({
                description:
                  'Employee base rate frequency used with payType Hourly. Common values are *Hour, Week*. Default is Hour. <br  />Max length: 10',
              }),
              t.Null(),
            ]),
          ),
          salary: t.Optional(
            t.Union([
              t.Number({
                description:
                  'Employee gross salary per pay period used with payType Salary.<br  />Decimal (12,6)',
              }),
              t.Null(),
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
    primaryStateTax: t.Optional(
      t.Object(
        {
          amount: t.Optional(
            t.Union([t.Number({ description: 'State tax code.<br  /> Max length: 50' }), t.Null()]),
          ),
          deductionsAmount: t.Optional(
            t.Number({
              description:
                'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
            }),
          ),
          dependentsAmount: t.Optional(
            t.Number({
              description:
                'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
            }),
          ),
          exemptions: t.Optional(
            t.Union([
              t.Number({ description: 'State tax exemptions value.<br  />Decimal (12,2)' }),
              t.Null(),
            ]),
          ),
          exemptions2: t.Optional(
            t.Union([
              t.Number({ description: 'State tax exemptions 2 value.<br  />Decimal (12,2)' }),
              t.Null(),
            ]),
          ),
          filingStatus: t.Optional(
            t.Union([
              t.String({
                description:
                  'Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
              }),
              t.Null(),
            ]),
          ),
          higherRate: t.Optional(
            t.Boolean({
              description:
                'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
            }),
          ),
          otherIncomeAmount: t.Optional(
            t.Number({
              description:
                'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
            }),
          ),
          percentage: t.Optional(
            t.Union([
              t.Number({ description: 'State Tax percentage. <br  />Decimal (12,2)' }),
              t.Null(),
            ]),
          ),
          specialCheckCalc: t.Optional(
            t.Union([
              t.String({
                description:
                  'Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br  />Max length: 10',
              }),
              t.Null(),
            ]),
          ),
          taxCalculationCode: t.Optional(
            t.Union([
              t.String({
                description:
                  'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
              }),
              t.Null(),
            ]),
          ),
          taxCode: t.Optional(
            t.Union([t.String({ description: 'State tax code.<br  /> Max length: 50' }), t.Null()]),
          ),
          w4FormYear: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The state W4 form year <br  />Integer',
            }),
          ),
        },
        {
          additionalProperties: false,
          description:
            'Add or update primary state tax code, amount type (taxCalculationCode), amount or percentage, filing status, exemptions, and supplemental check (specialCheckCalc) information. Only one primary state is allowed. Sending an updated primary state will replace the current primary state.',
        },
      ),
    ),
    priorLastName: t.Optional(
      t.Union([
        t.String({ description: 'Prior last name if applicable.<br  />Max length: 40' }),
        t.Null(),
      ]),
    ),
    salutation: t.Optional(
      t.Union([
        t.String({ description: 'Employee preferred salutation. <br  />Max length: 10' }),
        t.Null(),
      ]),
    ),
    ssn: t.Optional(
      t.Union([
        t.String({
          description:
            'Employee social security number. Leave it blank if valid social security number not available. <br  />Max length: 11',
        }),
        t.Null(),
      ]),
    ),
    status: t.Optional(
      t.Object(
        {
          adjustedSeniorityDate: t.Optional(
            t.Union([
              t.String({
                description:
                  'Adjusted seniority date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
              }),
              t.Null(),
            ]),
          ),
          changeReason: t.Optional(
            t.Union([
              t.String({
                description:
                  'Employee status change reason. Must match Company setup.<br  /> Max length: 15',
              }),
              t.Null(),
            ]),
          ),
          effectiveDate: t.Optional(
            t.Union([
              t.String({ description: 'Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.' }),
              t.Null(),
            ]),
          ),
          employeeStatus: t.Optional(
            t.Union([
              t.String({
                description:
                  'Employee current work status. Common values are *A* (Active), *L* (Leave of Absence), *T* (Terminated). <br  />Max length: 20',
              }),
              t.Null(),
            ]),
          ),
          hireDate: t.Optional(
            t.Union([
              t.String({
                description:
                  'Employee hired date. Updates to hire date are not allowed and will be ignored. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
              }),
              t.Null(),
            ]),
          ),
          isEligibleForRehire: t.Optional(
            t.Union([
              t.Boolean({ description: 'Indicates if employee eligible for rehire.' }),
              t.Null(),
            ]),
          ),
          reHireDate: t.Optional(
            t.Union([
              t.String({
                description:
                  'Rehire date if employee is rehired.  Updates to re-hire date are not allowed and will be ignored. Common formats are *MM-DD-CCYY, CCYY-MM-DD*.',
              }),
              t.Null(),
            ]),
          ),
          statusType: t.Optional(
            t.Union([
              t.String({
                description:
                  'The Status Type associated with the Employee Status code. Each Employee Status  code for a company is assigned to one of the Status Type values of  A (Active), L (Leave of Absence), T (Terminated).',
              }),
              t.Null(),
            ]),
          ),
          terminationDate: t.Optional(
            t.Union([
              t.String({
                description:
                  'Employee termination date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
              }),
              t.Null(),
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
    suffix: t.Optional(
      t.Union([
        t.String({
          description: 'Employee name suffix. Common values are *Jr, Sr, II*.<br  />Max length: 30',
        }),
        t.Null(),
      ]),
    ),
    taxSetup: t.Optional(
      t.Object(
        {
          fitwExemptNotes: t.Optional(
            t.Union([
              t.String({ description: 'Notes for FITW exemption.<br  /> Max length: 250' }),
              t.Null(),
            ]),
          ),
          fitwExemptReason: t.Optional(
            t.Union([
              t.String({
                description:
                  'Reason code for FITW exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
              }),
              t.Null(),
            ]),
          ),
          futaExemptNotes: t.Optional(
            t.Union([
              t.String({ description: 'Notes for FUTA exemption.<br  /> Max length: 250' }),
              t.Null(),
            ]),
          ),
          futaExemptReason: t.Optional(
            t.Union([
              t.String({
                description:
                  'Reason code for FUTA exemption. Common values are *501* (5019c)(3) Organization), *IC* (Independent Contractor).<br  /> Max length: 30',
              }),
              t.Null(),
            ]),
          ),
          isEmployee943: t.Optional(
            t.Boolean({ description: 'Indicates if employee in agriculture or farming.' }),
          ),
          isPension: t.Optional(
            t.Boolean({ description: 'Indicates if employee is eligible for pension.' }),
          ),
          isStatutory: t.Optional(
            t.Boolean({ description: 'Indicates if employee is statutory.' }),
          ),
          medExemptNotes: t.Optional(
            t.Union([
              t.String({ description: 'Notes for Medicare exemption.<br  /> Max length: 250' }),
              t.Null(),
            ]),
          ),
          medExemptReason: t.Optional(
            t.Union([
              t.String({
                description:
                  'Reason code for Medicare exemption. Common values are *501* (5019c)(3) Organization), *IC* (Independent Contractor).<br  /> Max length: 30',
              }),
              t.Null(),
            ]),
          ),
          sitwExemptNotes: t.Optional(
            t.Union([
              t.String({ description: 'Notes for SITW exemption.<br  /> Max length: 250' }),
              t.Null(),
            ]),
          ),
          sitwExemptReason: t.Optional(
            t.Union([
              t.String({
                description:
                  'Reason code for SITW exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
              }),
              t.Null(),
            ]),
          ),
          ssExemptNotes: t.Optional(
            t.Union([
              t.String({
                description: 'Notes for Social Security exemption.<br  /> Max length: 250',
              }),
              t.Null(),
            ]),
          ),
          ssExemptReason: t.Optional(
            t.Union([
              t.String({
                description:
                  'Reason code for Social Security exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
              }),
              t.Null(),
            ]),
          ),
          suiExemptNotes: t.Optional(
            t.Union([
              t.String({ description: 'Notes for SUI exemption.<br  /> Max length: 250' }),
              t.Null(),
            ]),
          ),
          suiExemptReason: t.Optional(
            t.Union([
              t.String({
                description:
                  'Reason code for SUI exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
              }),
              t.Null(),
            ]),
          ),
          suiState: t.Optional(
            t.Union([
              t.String({
                description:
                  'Employee SUI (State Unemployment Insurance) state. <br  />Max length: 2',
              }),
              t.Null(),
            ]),
          ),
          taxDistributionCode1099R: t.Optional(
            t.Union([
              t.String({
                description:
                  'Employee 1099R distribution code. Common values are *7* (Normal Distribution), *F* (Charitable Gift Annuity). <br  />Max length: 1',
              }),
              t.Null(),
            ]),
          ),
          taxForm: t.Optional(
            t.Union([
              t.String({
                description:
                  'Employee tax form for reporting income. Valid values are *W2, 1099M, 1099R*. Default is W2. <br  />Max length: 15',
              }),
              t.Null(),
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
    veteranDescription: t.Optional(
      t.Union([t.String({ description: 'Indicates if employee is a veteran.' }), t.Null()]),
    ),
    webTime: t.Optional(
      t.Object(
        {
          badgeNumber: t.Optional(
            t.Union([
              t.String({
                description:
                  'Badge number usually issued for time and attendance system use. <br  />Max length: 50',
              }),
              t.Null(),
            ]),
          ),
          chargeRate: t.Optional(
            t.Union([
              t.Number({
                description:
                  'Rate to be charged to third party for time worked by the employee. It is most commonly referenced in the Cost Center Charge, Cost Center Charge vs. Cost Reports, and the Customer Invoice time and attendance reports. <br  />Decimal (12,2)',
              }),
              t.Null(),
            ]),
          ),
          isTimeLaborEnabled: t.Optional(
            t.Union([
              t.Boolean({
                description:
                  'If set to true, changes to employee data will be reflected in Web Time.',
              }),
              t.Null(),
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
    workAddress: t.Optional(
      t.Object(
        {
          address1: t.Optional(
            t.Union([
              t.String({ description: '1st address line.<br  /> Max length: 40' }),
              t.Null(),
            ]),
          ),
          address2: t.Optional(
            t.Union([
              t.String({ description: '2nd address line. <br  /> Max length: 40' }),
              t.Null(),
            ]),
          ),
          city: t.Optional(
            t.Union([t.String({ description: 'City.<br  /> Max length: 40' }), t.Null()]),
          ),
          country: t.Optional(
            t.Union([t.String({ description: 'Country.<br  /> Max length: 30' }), t.Null()]),
          ),
          county: t.Optional(
            t.Union([t.String({ description: 'County.<br  /> Max length: 30' }), t.Null()]),
          ),
          emailAddress: t.Optional(
            t.Union([t.String({ description: 'Email. <br  />Max length: 50' }), t.Null()]),
          ),
          location: t.Optional(
            t.Union([
              t.String({ description: 'Work Location name. <br />Max length: 50' }),
              t.Null(),
            ]),
          ),
          mailStop: t.Optional(
            t.Union([
              t.String({ description: 'Employee mail stop.<br  /> Max length: 10' }),
              t.Null(),
            ]),
          ),
          mobilePhone: t.Optional(
            t.Union([
              t.String({ description: 'Mobile phone number.<br  /> Max length: 20' }),
              t.Null(),
            ]),
          ),
          pager: t.Optional(
            t.Union([
              t.String({ description: 'Employee pager number.<br  /> Max length: 20' }),
              t.Null(),
            ]),
          ),
          phone: t.Optional(
            t.Union([t.String({ description: 'Phone number.<br  /> Max length: 20' }), t.Null()]),
          ),
          phoneExtension: t.Optional(
            t.Union([
              t.String({ description: 'Phone number extension.<br  /> Max length: 10' }),
              t.Null(),
            ]),
          ),
          postalCode: t.Optional(
            t.Union([t.String({ description: 'Postal code.<br  /> Max length: 10' }), t.Null()]),
          ),
          state: t.Optional(
            t.Union([
              t.String({ description: 'State or province.<br  /> Max length: 2' }),
              t.Null(),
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
    workEligibility: t.Optional(
      t.Object(
        {
          alienOrAdmissionDocumentNumber: t.Optional(
            t.Union([
              t.String({
                description:
                  "Employee USCIS or Admission Number. <br  /> Must be 7-10 characters and may begin with an 'A'",
              }),
              t.Null(),
            ]),
          ),
          attestedDate: t.Optional(
            t.Union([
              t.String({
                description:
                  'The date the I-9 Verification form was attested by Employer or Authorized representative. Common formats are *MM-DD-CCYY, CCYY-MM-DD*.',
              }),
              t.Null(),
            ]),
          ),
          countryOfIssuance: t.Optional(
            t.Union([
              t.String({
                description:
                  'If Foreign Passport number is provided, provide its country of issuance. Must match Paylocity setup.<br  /> Max length: 30',
              }),
              t.Null(),
            ]),
          ),
          foreignPassportNumber: t.Optional(
            t.Union([
              t.String({ description: 'Foreign Passport Number.<br  /> Max length: 50' }),
              t.Null(),
            ]),
          ),
          i94AdmissionNumber: t.Optional(
            t.Union([
              t.String({
                description: 'Form I-94 admission number.<br  /> Must be 11 numeric characters',
              }),
              t.Null(),
            ]),
          ),
          i9DateVerified: t.Optional(
            t.Union([
              t.String({ description: 'Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.' }),
              t.Null(),
            ]),
          ),
          i9Notes: t.Optional(
            t.Union([
              t.String({ description: "Notes regarding employee's i9.<br  /> Max length: 4000" }),
              t.Null(),
            ]),
          ),
          isI9Verified: t.Optional(
            t.Union([
              t.Boolean({ description: 'Indicates if employee I9 is verified.' }),
              t.Null(),
            ]),
          ),
          isSsnVerified: t.Optional(
            t.Union([
              t.Boolean({ description: 'Indicates if employee SSN is verified.' }),
              t.Null(),
            ]),
          ),
          ssnDateVerified: t.Optional(
            t.Union([
              t.String({
                description:
                  'The date of employer verification of employee SSN. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
              }),
              t.Null(),
            ]),
          ),
          ssnNotes: t.Optional(
            t.Union([
              t.String({ description: "Notes regarding employee's SSN.<br  /> Max length: 4000" }),
              t.Null(),
            ]),
          ),
          visaType: t.Optional(
            t.Union([
              t.String({
                description:
                  'Employee Visa type. Must match one of the system coded values.<br  /> Max length: 100',
              }),
              t.Null(),
            ]),
          ),
          workAuthorization: t.Optional(
            t.Union([
              t.String({
                description:
                  'Employee work authorization. Must match one of the system coded values.<br  /> Max length: 100',
              }),
              t.Null(),
            ]),
          ),
          workUntil: t.Optional(
            t.Union([
              t.String({
                description:
                  'End date of employee work eligibility.  Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
              }),
              t.Null(),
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
  { additionalProperties: false, description: 'The employee model' },
)

export const EmployeeIdResponseSchema = t.Object(
  { employeeId: t.Optional(t.String({ description: 'The EmployeeId' })) },
  { description: 'The EmployeeId Response Model' },
)

export const EmployeeInfoSchema = t.Object(
  {
    employeeId: t.Optional(
      t.Union([t.String({ description: 'Employee Id.<br  /> Max length: 10' }), t.Null()]),
    ),
    statusCode: t.Optional(
      t.Union([
        t.String({
          description:
            'Employee current work status. Common values are *A* (Active), *L* (Leave of Absence), *T* (Terminated). <br  />Max length: 20',
        }),
        t.Null(),
      ]),
    ),
    statusTypeCode: t.Optional(
      t.Union([
        t.String({ description: 'Employee current work status type. <br  />Max length: 10' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'The employee info model' },
)

export const ErrorSchema = t.Object(
  {
    field: t.Optional(
      t.String({
        description:
          'The name of the field, or property in the request message that contains an error.',
      }),
    ),
    message: t.Optional(t.String({ description: 'The error message.' })),
    options: t.Optional(
      t.Array(
        t.Object(
          {
            code: t.Optional(t.String({ description: 'The code associated with this option.' })),
            description: t.Optional(t.String({ description: 'The description of the option.' })),
          },
          { description: 'The error option model' },
        ),
        {
          description:
            'A list of options associated with this error. These options may indicate valid values for the field, or property that contains an error.',
        },
      ),
    ),
    path: t.Optional(
      t.String({
        description:
          'The JSON path of the field, or property, that contains an error in the request message.',
      }),
    ),
  },
  { description: 'The error model' },
)

export const LocalTaxSchema = t.Object(
  {
    exemptions: t.Optional(
      t.Union([
        t.Number({ description: 'Local tax exemptions value.<br  />Decimal (12,2)' }),
        t.Null(),
      ]),
    ),
    exemptions2: t.Optional(
      t.Union([
        t.Number({ description: 'Local tax exemptions 2 value.<br  />Decimal (12,2)' }),
        t.Null(),
      ]),
    ),
    filingStatus: t.Optional(
      t.Union([
        t.String({
          description:
            'Employee local tax filing status. Must match specific local tax setup. <br  /> Max length: 50',
        }),
        t.Null(),
      ]),
    ),
    residentPSD: t.Optional(
      t.Union([
        t.String({
          description:
            'Resident PSD (political subdivision code) applicable in PA. Must match Company setup.<br  /> Max length: 9',
        }),
        t.Null(),
      ]),
    ),
    taxCode: t.Optional(
      t.Union([t.String({ description: 'Local tax code.<br  />Max length: 50' }), t.Null()]),
    ),
    workPSD: t.Optional(
      t.Union([
        t.String({
          description: 'Work location PSD. Must match Company setup. <br  /> Max length: 9',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'The Local Tax model' },
)

export const NonPrimaryStateTaxSchema = t.Object(
  {
    amount: t.Optional(
      t.Union([t.Number({ description: 'State tax code.<br  /> Max length: 50' }), t.Null()]),
    ),
    deductionsAmount: t.Optional(
      t.Number({
        description:
          'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
      }),
    ),
    dependentsAmount: t.Optional(
      t.Number({
        description:
          'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
      }),
    ),
    exemptions: t.Optional(
      t.Union([
        t.Number({ description: 'State tax exemptions value.<br  />Decimal (12,2)' }),
        t.Null(),
      ]),
    ),
    exemptions2: t.Optional(
      t.Union([
        t.Number({ description: 'State tax exemptions 2 value.<br  />Decimal (12,2)' }),
        t.Null(),
      ]),
    ),
    filingStatus: t.Optional(
      t.Union([
        t.String({
          description:
            'Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
        }),
        t.Null(),
      ]),
    ),
    higherRate: t.Optional(
      t.Boolean({
        description:
          'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
      }),
    ),
    otherIncomeAmount: t.Optional(
      t.Number({
        description:
          'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
      }),
    ),
    percentage: t.Optional(
      t.Union([t.Number({ description: 'State Tax percentage. <br  />Decimal (12,2)' }), t.Null()]),
    ),
    reciprocityCode: t.Optional(
      t.Union([
        t.String({ description: 'Non-primary state tax reciprocity code.<br  /> Max length: 50' }),
        t.Null(),
      ]),
    ),
    specialCheckCalc: t.Optional(
      t.Union([
        t.String({
          description:
            'Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br  />Max length: 10',
        }),
        t.Null(),
      ]),
    ),
    taxCalculationCode: t.Optional(
      t.Union([
        t.String({
          description:
            'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
        }),
        t.Null(),
      ]),
    ),
    taxCode: t.Optional(
      t.Union([t.String({ description: 'State tax code.<br  /> Max length: 50' }), t.Null()]),
    ),
    w4FormYear: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The state W4 form year <br  />Integer',
      }),
    ),
  },
  { additionalProperties: false, description: 'The Non-Primary State Tax model' },
)

export const PayStatementDetailsSchema = t.Object(
  {
    amount: t.Optional(t.Union([t.Number({ description: '.<br />' }), t.Null()])),
    checkDate: t.Optional(t.Union([t.String({ description: '.<br />' }), t.Null()])),
    det: t.Optional(t.Union([t.String({ description: '.<br />' }), t.Null()])),
    detCode: t.Optional(t.Union([t.String({ description: '.<br />' }), t.Null()])),
    detType: t.Optional(t.Union([t.String({ description: '.<br />' }), t.Null()])),
    eligibleCompensation: t.Optional(t.Union([t.Number({ description: '.<br />' }), t.Null()])),
    hours: t.Optional(t.Union([t.Number({ description: '.<br />' }), t.Null()])),
    rate: t.Optional(t.Union([t.Number({ description: '.<br />' }), t.Null()])),
    transactionNumber: t.Optional(t.Integer({ maximum: 9007199254740991, description: '<br />' })),
    transactionType: t.Optional(t.Union([t.String({ description: '.<br />' }), t.Null()])),
    year: t.Optional(t.Integer({ maximum: 9007199254740991, description: '.<br />' })),
  },
  { additionalProperties: false, description: 'The pay statement details model' },
)

export const PayStatementSummarySchema = t.Object(
  {
    autoPay: t.Optional(t.Boolean({ description: '.<br />' })),
    beginDate: t.Optional(t.Union([t.String({ description: '.<br />' }), t.Null()])),
    checkDate: t.Optional(t.Union([t.String({ description: '.<br />' }), t.Null()])),
    checkNumber: t.Optional(t.Integer({ maximum: 9007199254740991, description: '.<br />' })),
    directDepositAmount: t.Optional(t.Union([t.Number({ description: '.<br />' }), t.Null()])),
    endDate: t.Optional(t.Union([t.String({ description: '.<br />' }), t.Null()])),
    grossPay: t.Optional(t.Union([t.Number({ description: '.<br />' }), t.Null()])),
    hours: t.Optional(t.Union([t.Number({ description: '.<br />' }), t.Null()])),
    netCheck: t.Optional(t.Union([t.Number({ description: '.<br />' }), t.Null()])),
    netPay: t.Optional(t.Union([t.Number({ description: '.<br />' }), t.Null()])),
    overtimeDollars: t.Optional(t.Union([t.Number({ description: '.<br />' }), t.Null()])),
    overtimeHours: t.Optional(t.Union([t.Number({ description: '.<br />' }), t.Null()])),
    process: t.Optional(t.Integer({ maximum: 9007199254740991, description: '.<br />' })),
    regularDollars: t.Optional(t.Union([t.Number({ description: '.<br />' }), t.Null()])),
    regularHours: t.Optional(t.Union([t.Number({ description: '.<br />' }), t.Null()])),
    transactionNumber: t.Optional(t.Integer({ maximum: 9007199254740991, description: '<br />' })),
    voucherNumber: t.Optional(t.Integer({ maximum: 9007199254740991, description: '.<br />' })),
    workersCompCode: t.Optional(t.Union([t.String({ description: '.<br />' }), t.Null()])),
    year: t.Optional(t.Integer({ maximum: 9007199254740991, description: '.<br />' })),
  },
  { additionalProperties: false, description: 'The pay statement summary model' },
)

export const SensitiveDataSchema = t.Object(
  {
    disability: t.Optional(
      t.Object(
        {
          disability: t.Optional(
            t.Union([
              t.String({
                description:
                  "Description of employee's disability or accommodation.<br  />Max length: 50",
              }),
              t.Null(),
            ]),
          ),
          disabilityClassifications: t.Optional(
            t.Array(
              t.Object(
                {
                  classification: t.Optional(
                    t.Union([
                      t.String({
                        description:
                          'Indicates the type of disability. This field is only allowed if hasDisability is set to 1=Yes. Values include:<br  /><br  />Auditory<br  />Cognitive, learning, and neurological<br  />Physical<br  />Speech<br  />Vision<br  />Prefer not to say<br  /><br  />Valid values can be obtained from Company Codes endpoint, codeResource = disabilityClassification',
                      }),
                      t.Null(),
                    ]),
                  ),
                },
                { description: 'The disabilty classifications model' },
              ),
              { description: "Add or update employee's disability classifications" },
            ),
          ),
          hasDisability: t.Optional(
            t.Union([
              t.String({
                description:
                  'Indicates if the employee has a disability. Values include:<br  /><br  />0 = No<br  />1 = Yes<br  />2 = Prefer not to say',
              }),
              t.Null(),
            ]),
          ),
        },
        { additionalProperties: false, description: 'Add or update disability data.' },
      ),
    ),
    ethnicity: t.Optional(
      t.Object(
        {
          ethnicRacialIdentities: t.Optional(
            t.Array(
              t.Object(
                {
                  description: t.Optional(
                    t.Union([
                      t.String({
                        description:
                          "Employee's preferred or chosen ethnicity or race.<br  />Max length: 40.",
                      }),
                      t.Null(),
                    ]),
                  ),
                },
                { description: 'The ethnic racial identity model' },
              ),
              { description: 'Add or update Ethnic Racial Identity' },
            ),
          ),
          ethnicity: t.Optional(
            t.Union([
              t.String({
                description:
                  "Employee's legal ethnicity or race.<br  />A = Asian<br  />B = Black<br  />H = Hispanic<br  />I = American Indian<br  />N = Native Hawaiian or Pacific Islander<br  />T = Two or More Races<br  />W = White<br  /><br  />Valid values can be obtained from Company Codes endpoint, codeResource = ethnicity",
              }),
              t.Null(),
            ]),
          ),
        },
        { additionalProperties: false, description: 'Add or update ethnicity data.' },
      ),
    ),
    gender: t.Optional(
      t.Object(
        {
          displayPronouns: t.Optional(
            t.Union([
              t.Boolean({
                description:
                  "Specifies whether employee's preferred pronouns will be displayed to co-workers in Community, Directory, etc. Values include:<br  /><br  />0 = No<br  />1 = Yes",
              }),
              t.Null(),
            ]),
          ),
          genderIdentityDescription: t.Optional(
            t.Union([
              t.String({
                description:
                  "Employee's preferred or chosen gender identification.<br  />Max length: 40",
              }),
              t.Null(),
            ]),
          ),
          identifyAsLegalGender: t.Optional(
            t.Union([
              t.String({
                description:
                  "Employee's self-identification of legal gender. Numerical values include:<br  /><br  />0 = No<br  />1 = Yes<br  />2 = Prefer not to say",
              }),
              t.Null(),
            ]),
          ),
          legalGender: t.Optional(
            t.Union([
              t.String({
                description:
                  "Employee's legal gender. Values include:<br  /><br  />M = Male<br  />F = Female<br  /><br  />Valid values can be obtained from Company Codes endpoint, codeResource = legalGender",
              }),
              t.Null(),
            ]),
          ),
          pronouns: t.Optional(
            t.Union([
              t.String({
                description:
                  "Employee's preferred or chosen pronouns. Values include:<br  /><br  />He / Him / His<br  />She / Her / Hers<br  />They / Them / Theirs<br  />Prefer not to say<br  /><br  />Valid values can be obtained from Company Codes endpoint, codeResource = preferredPronouns",
              }),
              t.Null(),
            ]),
          ),
          sexualOrientation: t.Optional(
            t.Union([
              t.String({
                description:
                  "Employee's self-identification of sexual orientation. Values may include values below. Additionally, any custom value may be provided.<br  /><br  />Asexual<br  />Gay / Lesbian<br  />Heterosexual / Straight<br  />Pansexual<br  />Queer<br  />Bisexual<br  />Prefer not to say",
              }),
              t.Null(),
            ]),
          ),
        },
        { additionalProperties: false, description: 'Add or update gender data.' },
      ),
    ),
    veteran: t.Optional(
      t.Object(
        {
          isVeteran: t.Optional(
            t.Union([
              t.String({
                description:
                  'Indicates if the employee is a veteran.  Values include:<br  /><br  />0 = No<br  />1 = Yes<br  />2 = Prefer not to say',
              }),
              t.Null(),
            ]),
          ),
          veteran: t.Optional(
            t.Union([
              t.String({ description: "Employee's Veteran Notes<br  />Max length: 50" }),
              t.Null(),
            ]),
          ),
        },
        { additionalProperties: false, description: 'Add or update veteran data.' },
      ),
    ),
  },
  { additionalProperties: false, description: 'The sensitive data model' },
)

export const StagedEmployeeSchema = t.Object(
  {
    additionalDirectDeposit: t.Optional(
      t.Array(
        t.Object(
          {
            accountNumber: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Account number, entered without special characters and spaces. <br  />Max length: 17<br />',
                }),
                t.Null(),
              ]),
            ),
            accountType: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br   />Max length: 1<br />',
                }),
                t.Null(),
              ]),
            ),
            amount: t.Optional(
              t.Union([
                t.Number({
                  description:
                    'Amount value to be deposited to the account.<br  />Decimal (12,2)<br />',
                }),
                t.Null(),
              ]),
            ),
            amountType: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Amount type to indicate the context of the amount. Common values are *F* (FLAT), *F-* (Net Minus), *P* (Percent). <br  /> Max length: 5<br />',
                }),
                t.Null(),
              ]),
            ),
            isSkipPreNote: t.Optional(
              t.Union([
                t.Boolean({ description: 'Indicates if account will not pre-note.<br />' }),
                t.Null(),
              ]),
            ),
            preNoteDate: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
                }),
                t.Null(),
              ]),
            ),
            routingNumber: t.Optional(
              t.Union([
                t.String({
                  description:
                    'ABA Transit Routing Number, entered without dashes or spaces. <br  />Max length: 9<br />',
                }),
                t.Null(),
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
    benefitSetup: t.Optional(
      t.Array(
        t.Object(
          {
            benefitClass: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Benefit Class code. Values are configured in Web Pay Company > Setup > Benefits > Classes.<br  />Max length: 30',
                }),
                t.Null(),
              ]),
            ),
            benefitClassEffectiveDate: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Date when Benefit Class takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                }),
                t.Null(),
              ]),
            ),
            benefitSalary: t.Optional(
              t.Union([
                t.Number({ description: 'Salary used to configure benefits.<br  />Decimal(12,2)' }),
                t.Null(),
              ]),
            ),
            benefitSalaryEffectiveDate: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Date when Benefit Salary takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                }),
                t.Null(),
              ]),
            ),
            doNotApplyAdministrativePeriod: t.Optional(
              t.Union([
                t.Boolean({
                  description:
                    'Applicable only for ACA Enhanced clients and Benefit Classes with ACA Employment Type of Full Time.',
                }),
                t.Null(),
              ]),
            ),
            isMeasureAcaEligibility: t.Optional(
              t.Union([
                t.Boolean({
                  description:
                    'Only valid for ACA Enhanced clients and Benefit Classes that are ACA Employment Type of Full Time.',
                }),
                t.Null(),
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
    birthDate: t.Optional(
      t.Union([
        t.String({
          description: 'Employee birthdate. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
        }),
        t.Null(),
      ]),
    ),
    customBooleanFields: t.Optional(
      t.Array(
        t.Object(
          {
            category: t.Literal('PayrollAndHR', {
              description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
            }),
            label: t.Union([
              t.String({
                description:
                  'The custom field label whose value is to be added/updated. Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
              }),
              t.Null(),
            ]),
            value: t.Union([
              t.Boolean({ description: 'The custom boolean field value.' }),
              t.Null(),
            ]),
          },
          { additionalProperties: false, description: '' },
        ),
        { maxItems: 8, description: 'Up to 8 custom fields of boolean (checkbox) type value.' },
      ),
    ),
    customDateFields: t.Optional(
      t.Array(
        t.Object(
          {
            category: t.Literal('PayrollAndHR', {
              description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
            }),
            label: t.Union([
              t.String({
                description:
                  'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
              }),
              t.Null(),
            ]),
            value: t.Union([
              t.String({
                description:
                  'The custom date field value.  Common formats include MM-DD-CCYY, CCYY-MM-DD.',
              }),
              t.Null(),
            ]),
          },
          { additionalProperties: false, description: '' },
        ),
        { maxItems: 8, description: 'Up to 8 custom fields of the date type value.' },
      ),
    ),
    customDropDownFields: t.Optional(
      t.Array(
        t.Object(
          {
            category: t.Literal('PayrollAndHR', {
              description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
            }),
            label: t.Union([
              t.String({
                description:
                  'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
              }),
              t.Null(),
            ]),
            value: t.Union([
              t.String({
                description:
                  'The custom dropdown field value.  Values are configured in Web Pay Company > Setup > List Values > Lookup Values > Custom Fields: PayrollAndHR.  Max length: 10.',
              }),
              t.Null(),
            ]),
          },
          { additionalProperties: false, description: '' },
        ),
        { maxItems: 8, description: 'Up to 8 custom fields of the dropdown type value.' },
      ),
    ),
    customNumberFields: t.Optional(
      t.Array(
        t.Object(
          {
            category: t.Literal('PayrollAndHR', {
              description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
            }),
            label: t.Union([
              t.String({
                description:
                  'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
              }),
              t.Null(),
            ]),
            value: t.Union([
              t.Number({ description: 'The custom number field value.  Decimal (18,6).' }),
              t.Null(),
            ]),
          },
          { additionalProperties: false, description: '' },
        ),
        { maxItems: 8, description: 'Up to 8 custom fields of numeric type value.' },
      ),
    ),
    customTextFields: t.Optional(
      t.Array(
        t.Object(
          {
            category: t.Literal('PayrollAndHR', {
              description: "The custom field category.  Acceptable value is 'PayrollAndHR'.",
            }),
            label: t.Union([
              t.String({
                description:
                  'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
              }),
              t.Null(),
            ]),
            value: t.Union([
              t.String({ description: 'The custom text field value.  Max length: 255.' }),
              t.Null(),
            ]),
          },
          { additionalProperties: false, description: '' },
        ),
        { maxItems: 8, description: 'Up to 8 custom fields of text type value.' },
      ),
    ),
    departmentPosition: t.Optional(
      t.Array(
        t.Object(
          {
            changeReason: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Employee department/position change reason. Must match Company setup. <br  />Max length: 15',
                }),
                t.Null(),
              ]),
            ),
            clockBadgeNumber: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Employee clock badge number. Defaults to employeeId. <br  />Max length: 10',
                }),
                t.Null(),
              ]),
            ),
            costCenter1: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
                }),
                t.Null(),
              ]),
            ),
            costCenter2: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
                }),
                t.Null(),
              ]),
            ),
            costCenter3: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
                }),
                t.Null(),
              ]),
            ),
            effectiveDate: t.Optional(
              t.Union([
                t.String({
                  description:
                    'The date the position takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                }),
                t.Null(),
              ]),
            ),
            employeeType: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Employee current employment type. Common values *RFT (Regular Full Time), RPT (Regular Part Time), SNL (Seasonal), TFT (Temporary Full Time), TPT (Temporary Part Time)*. <br  />Max length: 10',
                }),
                t.Null(),
              ]),
            ),
            equalEmploymentOpportunityClass: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Values are configured in Company > Setup > HR > EEO Classes.<br  /> Max length: 10',
                }),
                t.Null(),
              ]),
            ),
            isMinimumWageExempt: t.Optional(
              t.Union([
                t.Boolean({ description: 'Indicates if employee is exempt from minimum wage.' }),
                t.Null(),
              ]),
            ),
            isOvertimeExempt: t.Optional(
              t.Union([
                t.Boolean({ description: 'Indicates if employee is exempt from overtime.' }),
                t.Null(),
              ]),
            ),
            isSupervisorReviewer: t.Optional(
              t.Union([
                t.Boolean({ description: 'Indicates if employee is a supervisor or reviewer.' }),
                t.Null(),
              ]),
            ),
            isUnionDuesCollected: t.Optional(
              t.Union([
                t.Boolean({ description: 'Indicates if union dues are collected.' }),
                t.Null(),
              ]),
            ),
            isUnionInitiationCollected: t.Optional(
              t.Union([
                t.Boolean({ description: 'Indicates if initiations fees are collected.' }),
                t.Null(),
              ]),
            ),
            jobTitle: t.Optional(
              t.Union([
                t.String({ description: 'Employee current job title. <br  />Max length: 50' }),
                t.Null(),
              ]),
            ),
            payGroup: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Employee pay group. Must match Company setup. <br  /> Max length: 20',
                }),
                t.Null(),
              ]),
            ),
            positionCode: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Employee position code. Must match Company setup.<br  />Max length: 20',
                }),
                t.Null(),
              ]),
            ),
            shift: t.Optional(
              t.Union([
                t.String({ description: 'Employee work shift.<br  />Max length: 255' }),
                t.Null(),
              ]),
            ),
            supervisorCompanyNumber: t.Optional(
              t.Union([
                t.String({
                  description:
                    "Supervisor's company number. Defaults to employee company number.<br  />Max length: 9",
                }),
                t.Null(),
              ]),
            ),
            supervisorEmployeeId: t.Optional(
              t.Union([
                t.String({ description: 'EmployeeId of the supervisor. <br  />Max length: 10' }),
                t.Null(),
              ]),
            ),
            tipped: t.Optional(
              t.Union([
                t.String({ description: 'Indicates if employee receives tips.' }),
                t.Null(),
              ]),
            ),
            unionAffiliationDate: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Employee union affiliation effective date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                }),
                t.Null(),
              ]),
            ),
            unionCode: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Employee union code. Must match Company setup. <br  />Max length: 10',
                }),
                t.Null(),
              ]),
            ),
            unionPosition: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Employee union position. Must match Company setup. <br  />Max length: 30',
                }),
                t.Null(),
              ]),
            ),
            workersCompensation: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Employee worker compensation code. Must match Company setup.<br  /> Max length: 10',
                }),
                t.Null(),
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
    disabilityDescription: t.Optional(
      t.Union([
        t.String({ description: 'Indicates if employee has disability status.' }),
        t.Null(),
      ]),
    ),
    employeeId: t.Optional(
      t.Union([
        t.String({
          description:
            'Leave blank to have Web Pay automatically assign the next available employee ID.<br  /> Max length: 10',
        }),
        t.Null(),
      ]),
    ),
    ethnicity: t.Optional(
      t.Union([t.String({ description: 'Employee ethnicity.<br  /> Max length: 10' }), t.Null()]),
    ),
    federalTax: t.Optional(
      t.Array(
        t.Object(
          {
            amount: t.Optional(
              t.Union([t.Number({ description: 'Tax amount. <br  />Decimal (12,2)' }), t.Null()]),
            ),
            deductionsAmount: t.Optional(
              t.Number({
                description:
                  'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
              }),
            ),
            dependentsAmount: t.Optional(
              t.Number({
                description:
                  'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
              }),
            ),
            exemptions: t.Optional(
              t.Union([
                t.Number({ description: 'Federal tax exemptions value. <br  />Decimal (12,2)' }),
                t.Null(),
              ]),
            ),
            filingStatus: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Employee federal filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
                }),
                t.Null(),
              ]),
            ),
            higherRate: t.Optional(
              t.Boolean({
                description:
                  'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
              }),
            ),
            otherIncomeAmount: t.Optional(
              t.Number({
                description:
                  'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
              }),
            ),
            percentage: t.Optional(
              t.Union([
                t.Number({ description: 'Tax percentage. <br  />Decimal (12,2)' }),
                t.Null(),
              ]),
            ),
            taxCalculationCode: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
                }),
                t.Null(),
              ]),
            ),
            w4FormYear: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'The federal W4 form year <br  />Integer',
              }),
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
    firstName: t.Optional(
      t.Union([t.String({ description: 'Employee first name. <br  />Max length: 40' }), t.Null()]),
    ),
    fitwExemptReason: t.Optional(
      t.Union([
        t.String({
          description:
            'Reason code for FITW exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
        }),
        t.Null(),
      ]),
    ),
    futaExemptReason: t.Optional(
      t.Union([
        t.String({
          description:
            'Reason code for FUTA exemption. Common values are *501* (5019c)(3) Organization), *IC* (Independent Contractor).<br  /> Max length: 30',
        }),
        t.Null(),
      ]),
    ),
    gender: t.Optional(
      t.Union([
        t.String({
          description:
            'Employee gender. Common values *M* (Male), *F* (Female). <br  />Max length: 1',
        }),
        t.Null(),
      ]),
    ),
    homeAddress: t.Optional(
      t.Array(
        t.Object(
          {
            address1: t.Optional(
              t.Union([
                t.String({ description: '1st address line.<br  /> Max length: 40' }),
                t.Null(),
              ]),
            ),
            address2: t.Optional(
              t.Union([
                t.String({ description: '2nd address line. <br  /> Max length: 40' }),
                t.Null(),
              ]),
            ),
            city: t.Optional(
              t.Union([t.String({ description: 'City.<br  /> Max length: 40' }), t.Null()]),
            ),
            country: t.Optional(
              t.Union([t.String({ description: 'Country.<br  /> Max length: 30' }), t.Null()]),
            ),
            county: t.Optional(
              t.Union([t.String({ description: 'County.<br  /> Max length: 30' }), t.Null()]),
            ),
            emailAddress: t.Optional(
              t.Union([t.String({ description: 'Email. <br  />Max length: 50' }), t.Null()]),
            ),
            mobilePhone: t.Optional(
              t.Union([
                t.String({ description: 'Mobile phone number.<br  /> Max length: 12' }),
                t.Null(),
              ]),
            ),
            phone: t.Optional(
              t.Union([t.String({ description: 'Phone number.<br  /> Max length: 12' }), t.Null()]),
            ),
            postalCode: t.Optional(
              t.Union([t.String({ description: 'Postal code.<br  /> Max length: 10' }), t.Null()]),
            ),
            state: t.Optional(
              t.Union([
                t.String({ description: 'State or province.<br  /> Max length: 2' }),
                t.Null(),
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
    isEmployee943: t.Optional(
      t.Union([
        t.Boolean({ description: 'Indicates if employee in agriculture or farming.' }),
        t.Null(),
      ]),
    ),
    isSmoker: t.Optional(
      t.Union([t.Boolean({ description: 'Indicates if employee is a smoker.' }), t.Null()]),
    ),
    lastName: t.Optional(
      t.Union([t.String({ description: 'Employee last name. <br  />Max length: 40' }), t.Null()]),
    ),
    localTax: t.Optional(
      t.Array(
        t.Object(
          {
            exemptions: t.Optional(
              t.Union([
                t.Number({ description: 'Local tax exemptions value.<br  />Decimal (12,2)' }),
                t.Null(),
              ]),
            ),
            exemptions2: t.Optional(
              t.Union([
                t.Number({ description: 'Local tax exemptions 2 value.<br  />Decimal (12,2)' }),
                t.Null(),
              ]),
            ),
            filingStatus: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Employee local tax filing status. Must match specific local tax setup. <br  /> Max length: 50',
                }),
                t.Null(),
              ]),
            ),
            residentPSD: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Resident PSD (political subdivision code) applicable in PA. Must match Company setup.<br  /> Max length: 9',
                }),
                t.Null(),
              ]),
            ),
            taxCode: t.Optional(
              t.Union([
                t.String({ description: 'Local tax code.<br  />Max length: 50' }),
                t.Null(),
              ]),
            ),
            workPSD: t.Optional(
              t.Union([
                t.String({
                  description: 'Work location PSD. Must match Company setup. <br  /> Max length: 9',
                }),
                t.Null(),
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
    mainDirectDeposit: t.Optional(
      t.Array(
        t.Object(
          {
            accountNumber: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Account number, entered without special characters and spaces. <br  />Max length: 17',
                }),
                t.Null(),
              ]),
            ),
            accountType: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br   />Max length: 1',
                }),
                t.Null(),
              ]),
            ),
            isSkipPreNote: t.Optional(
              t.Union([
                t.Boolean({ description: 'Indicates if account will not pre-note.' }),
                t.Null(),
              ]),
            ),
            preNoteDate: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                }),
                t.Null(),
              ]),
            ),
            routingNumber: t.Optional(
              t.Union([
                t.String({
                  description:
                    'ABA Transit Routing Number, entered without dashes or spaces. <br  />Max length: 9',
                }),
                t.Null(),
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
    maritalStatus: t.Optional(
      t.Union([
        t.String({
          description:
            'Employee marital status. Common values *D (Divorced), M (Married), S (Single), W (Widowed)*. <br  />Max length: 10',
        }),
        t.Null(),
      ]),
    ),
    medExemptReason: t.Optional(
      t.Union([
        t.String({
          description:
            'Reason code for Medicare exemption. Common values are *501* (5019c)(3) Organization), *IC* (Independent Contractor).<br  /> Max length: 30',
        }),
        t.Null(),
      ]),
    ),
    middleName: t.Optional(
      t.Union([t.String({ description: 'Employee middle name.<br  /> Max length: 20' }), t.Null()]),
    ),
    nonPrimaryStateTax: t.Optional(
      t.Array(
        t.Object(
          {
            amount: t.Optional(
              t.Union([
                t.Number({ description: 'State tax code.<br  /> Max length: 50' }),
                t.Null(),
              ]),
            ),
            deductionsAmount: t.Optional(
              t.Number({
                description:
                  'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
              }),
            ),
            dependentsAmount: t.Optional(
              t.Number({
                description:
                  'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
              }),
            ),
            exemptions: t.Optional(
              t.Union([
                t.Number({ description: 'State tax exemptions value.<br  />Decimal (12,2)' }),
                t.Null(),
              ]),
            ),
            exemptions2: t.Optional(
              t.Union([
                t.Number({ description: 'State tax exemptions 2 value.<br  />Decimal (12,2)' }),
                t.Null(),
              ]),
            ),
            filingStatus: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
                }),
                t.Null(),
              ]),
            ),
            higherRate: t.Optional(
              t.Boolean({
                description:
                  'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
              }),
            ),
            otherIncomeAmount: t.Optional(
              t.Number({
                description:
                  'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
              }),
            ),
            percentage: t.Optional(
              t.Union([
                t.Number({ description: 'State Tax percentage. <br  />Decimal (12,2)' }),
                t.Null(),
              ]),
            ),
            reciprocityCode: t.Optional(
              t.Union([
                t.String({
                  description: 'Non-primary state tax reciprocity code.<br  /> Max length: 50',
                }),
                t.Null(),
              ]),
            ),
            specialCheckCalc: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br  />Max length: 10',
                }),
                t.Null(),
              ]),
            ),
            taxCalculationCode: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
                }),
                t.Null(),
              ]),
            ),
            taxCode: t.Optional(
              t.Union([
                t.String({ description: 'State tax code.<br  /> Max length: 50' }),
                t.Null(),
              ]),
            ),
            w4FormYear: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'The state W4 form year <br  />Integer',
              }),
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
    preferredName: t.Optional(
      t.Union([
        t.String({ description: 'Employee preferred display name.<br  /> Max length: 20' }),
        t.Null(),
      ]),
    ),
    primaryPayRate: t.Optional(
      t.Array(
        t.Object(
          {
            baseRate: t.Optional(
              t.Union([
                t.Number({
                  description:
                    'Employee base rate, used for Hourly employees. <br  />Decimal (12,2)',
                }),
                t.Null(),
              ]),
            ),
            changeReason: t.Optional(
              t.Union([
                t.String({ description: 'Pay rate change reason.<br  /> Max length: 30' }),
                t.Null(),
              ]),
            ),
            defaultHours: t.Optional(
              t.Union([
                t.Number({
                  description:
                    'Employee default hours consistently worked. If autoPayType is set to D, employee will be paid hourly base rate for the defaultHours. <br  />Decimal (12,2)',
                }),
                t.Null(),
              ]),
            ),
            effectiveDate: t.Optional(
              t.Union([
                t.String({
                  description:
                    "The date the employee's pay rate takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.",
                }),
                t.Null(),
              ]),
            ),
            isAutoPay: t.Optional(
              t.Union([
                t.Boolean({
                  description:
                    'If set to *True*, employee will be paid automatically using deafultHours.',
                }),
                t.Null(),
              ]),
            ),
            payFrequency: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Employee current pay frequency. Common values are *A (Annual), B (Bi-Weekly), D (Daily), M (Monthly), S (Semi-Monthly), Q (Quarterly), W (Weekly)*. <br  />Max length: 5',
                }),
                t.Null(),
              ]),
            ),
            payGrade: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Employee pay grade. Must match Company setup. <br  /> Max length: 10',
                }),
                t.Null(),
              ]),
            ),
            payType: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Employee pay type (rate code). Valid values are *Hourly* or *Salary*. <br  />Max length: 10',
                }),
                t.Null(),
              ]),
            ),
            ratePer: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Employee base rate frequency used with payType Hourly. Common values are *Hour, Week*. Default is Hour. <br  />Max length: 10',
                }),
                t.Null(),
              ]),
            ),
            salary: t.Optional(
              t.Union([
                t.Number({
                  description:
                    'Employee gross salary per pay period used with payType Salary.<br  />Decimal (12,6)',
                }),
                t.Null(),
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
    primaryStateTax: t.Optional(
      t.Array(
        t.Object(
          {
            amount: t.Optional(
              t.Union([
                t.Number({ description: 'State tax code.<br  /> Max length: 50' }),
                t.Null(),
              ]),
            ),
            deductionsAmount: t.Optional(
              t.Number({
                description:
                  'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
              }),
            ),
            dependentsAmount: t.Optional(
              t.Number({
                description:
                  'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
              }),
            ),
            exemptions: t.Optional(
              t.Union([
                t.Number({ description: 'State tax exemptions value.<br  />Decimal (12,2)' }),
                t.Null(),
              ]),
            ),
            exemptions2: t.Optional(
              t.Union([
                t.Number({ description: 'State tax exemptions 2 value.<br  />Decimal (12,2)' }),
                t.Null(),
              ]),
            ),
            filingStatus: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
                }),
                t.Null(),
              ]),
            ),
            higherRate: t.Optional(
              t.Boolean({
                description:
                  'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
              }),
            ),
            otherIncomeAmount: t.Optional(
              t.Number({
                description:
                  'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
              }),
            ),
            percentage: t.Optional(
              t.Union([
                t.Number({ description: 'State Tax percentage. <br  />Decimal (12,2)' }),
                t.Null(),
              ]),
            ),
            specialCheckCalc: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br  />Max length: 10',
                }),
                t.Null(),
              ]),
            ),
            taxCalculationCode: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
                }),
                t.Null(),
              ]),
            ),
            taxCode: t.Optional(
              t.Union([
                t.String({ description: 'State tax code.<br  /> Max length: 50' }),
                t.Null(),
              ]),
            ),
            w4FormYear: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'The state W4 form year <br  />Integer',
              }),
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
    priorLastName: t.Optional(
      t.Union([
        t.String({ description: 'Prior last name if applicable.<br  />Max length: 40' }),
        t.Null(),
      ]),
    ),
    salutation: t.Optional(
      t.Union([
        t.String({ description: 'Employee preferred salutation. <br  />Max length: 10' }),
        t.Null(),
      ]),
    ),
    sitwExemptReason: t.Optional(
      t.Union([
        t.String({
          description:
            'Reason code for SITW exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
        }),
        t.Null(),
      ]),
    ),
    ssExemptReason: t.Optional(
      t.Union([
        t.String({
          description:
            'Reason code for Social Security exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
        }),
        t.Null(),
      ]),
    ),
    ssn: t.Optional(
      t.Union([
        t.String({
          description:
            'Employee social security number. Leave it blank if valid social security number not available. <br  />Max length: 11',
        }),
        t.Null(),
      ]),
    ),
    status: t.Optional(
      t.Array(
        t.Object(
          {
            adjustedSeniorityDate: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Adjusted seniority date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                }),
                t.Null(),
              ]),
            ),
            changeReason: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Employee status change reason. Must match Company setup.<br  /> Max length: 15',
                }),
                t.Null(),
              ]),
            ),
            effectiveDate: t.Optional(
              t.Union([
                t.String({ description: 'Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.' }),
                t.Null(),
              ]),
            ),
            employeeStatus: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Employee current work status. Common values are *A* (Active), *L* (Leave of Absence), *T* (Terminated). <br  />Max length: 20',
                }),
                t.Null(),
              ]),
            ),
            hireDate: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Employee hired date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                }),
                t.Null(),
              ]),
            ),
            isEligibleForRehire: t.Optional(
              t.Union([
                t.Boolean({ description: 'Indicates if employee eligible for rehire.' }),
                t.Null(),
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
    suffix: t.Optional(
      t.Union([
        t.String({
          description: 'Employee name suffix. Common values are *Jr, Sr, II*.<br  />Max length: 30',
        }),
        t.Null(),
      ]),
    ),
    suiExemptReason: t.Optional(
      t.Union([
        t.String({
          description:
            'Reason code for SUI exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
        }),
        t.Null(),
      ]),
    ),
    suiState: t.Optional(
      t.Union([
        t.String({
          description: 'Employee SUI (State Unemployment Insurance) state. <br  />Max length: 2',
        }),
        t.Null(),
      ]),
    ),
    taxDistributionCode1099R: t.Optional(
      t.Union([
        t.String({
          description:
            'Employee 1099R distribution code. Common values are *7* (Normal Distribution), *F* (Charitable Gift Annuity). <br  />Max length: 1',
        }),
        t.Null(),
      ]),
    ),
    taxForm: t.Optional(
      t.Union([
        t.String({
          description:
            'Employee tax form for reporting income. Valid values are *W2, 1099M, 1099R*. Default is W2. <br  />Max length: 15',
        }),
        t.Null(),
      ]),
    ),
    veteranDescription: t.Optional(
      t.Union([t.String({ description: 'Indicates if employee is a veteran.' }), t.Null()]),
    ),
    webTime: t.Optional(
      t.Object(
        {
          badgeNumber: t.Optional(
            t.Union([
              t.String({
                description:
                  'Badge number usually issued for time and attendance system use. <br  />Max length: 50',
              }),
              t.Null(),
            ]),
          ),
          chargeRate: t.Optional(
            t.Union([
              t.Number({
                description:
                  'Rate to be charged to third party for time worked by the employee. It is most commonly referenced in the Cost Center Charge, Cost Center Charge vs. Cost Reports, and the Customer Invoice time and attendance reports. <br  />Decimal (12,2)',
              }),
              t.Null(),
            ]),
          ),
          isTimeLaborEnabled: t.Optional(
            t.Union([
              t.Boolean({
                description:
                  'If set to true, changes to employee data will be reflected in Web Time.',
              }),
              t.Null(),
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
    workAddress: t.Optional(
      t.Array(
        t.Object(
          {
            address1: t.Optional(
              t.Union([
                t.String({ description: '1st address line.<br  /> Max length: 40' }),
                t.Null(),
              ]),
            ),
            address2: t.Optional(
              t.Union([
                t.String({ description: '2nd address line. <br  /> Max length: 40' }),
                t.Null(),
              ]),
            ),
            city: t.Optional(
              t.Union([t.String({ description: 'City.<br  /> Max length: 40' }), t.Null()]),
            ),
            country: t.Optional(
              t.Union([t.String({ description: 'Country.<br  /> Max length: 30' }), t.Null()]),
            ),
            county: t.Optional(
              t.Union([t.String({ description: 'County.<br  /> Max length: 30' }), t.Null()]),
            ),
            emailAddress: t.Optional(
              t.Union([t.String({ description: 'Email. <br  />Max length: 50' }), t.Null()]),
            ),
            mobilePhone: t.Optional(
              t.Union([
                t.String({ description: 'Mobile phone number.<br  /> Max length: 12' }),
                t.Null(),
              ]),
            ),
            pager: t.Optional(
              t.Union([
                t.String({ description: 'Employee pager number.<br  /> Max length: 20' }),
                t.Null(),
              ]),
            ),
            phone: t.Optional(
              t.Union([t.String({ description: 'Phone number.<br  /> Max length: 12' }), t.Null()]),
            ),
            phoneExtension: t.Optional(
              t.Union([
                t.String({ description: 'Phone number extension.<br  /> Max length: 10' }),
                t.Null(),
              ]),
            ),
            postalCode: t.Optional(
              t.Union([t.String({ description: 'Postal code.<br  /> Max length: 10' }), t.Null()]),
            ),
            state: t.Optional(
              t.Union([
                t.String({ description: 'State or province.<br  /> Max length: 2' }),
                t.Null(),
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
    workEligibility: t.Optional(
      t.Array(
        t.Object(
          {
            alienOrAdmissionDocumentNumber: t.Optional(
              t.Union([
                t.String({
                  description:
                    "Employee USCIS or Admission Number. <br  /> Must be 7-10 characters and may begin with an 'A'",
                }),
                t.Null(),
              ]),
            ),
            attestedDate: t.Optional(
              t.Union([
                t.String({
                  description:
                    'The date the I-9 Verification form was attested by Employer or Authorized representative. Common formats are *MM-DD-CCYY, CCYY-MM-DD*.',
                }),
                t.Null(),
              ]),
            ),
            countryOfIssuance: t.Optional(
              t.Union([
                t.String({
                  description:
                    'If Foreign Passport number is provided, provide its country of issuance. Must match Paylocity setup.<br  /> Max length: 30',
                }),
                t.Null(),
              ]),
            ),
            foreignPassportNumber: t.Optional(
              t.Union([
                t.String({ description: 'Foreign Passport Number.<br  /> Max length: 50' }),
                t.Null(),
              ]),
            ),
            i94AdmissionNumber: t.Optional(
              t.Union([
                t.String({
                  description: 'Form I-94 admission number.<br  /> Must be 11 numeric characters',
                }),
                t.Null(),
              ]),
            ),
            i9DateVerified: t.Optional(
              t.Union([
                t.String({ description: 'Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.' }),
                t.Null(),
              ]),
            ),
            i9Notes: t.Optional(
              t.Union([
                t.String({ description: "Notes regarding employee's i9.<br  /> Max length: 4000" }),
                t.Null(),
              ]),
            ),
            isI9Verified: t.Optional(
              t.Union([
                t.Boolean({ description: 'Indicates if employee I9 is verified.' }),
                t.Null(),
              ]),
            ),
            isSsnVerified: t.Optional(
              t.Union([
                t.Boolean({ description: 'Indicates if employee SSN is verified.' }),
                t.Null(),
              ]),
            ),
            ssnDateVerified: t.Optional(
              t.Union([
                t.String({
                  description:
                    'The date of employer verification of employee SSN. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                }),
                t.Null(),
              ]),
            ),
            ssnNotes: t.Optional(
              t.Union([
                t.String({
                  description: "Notes regarding employee's SSN.<br  /> Max length: 4000",
                }),
                t.Null(),
              ]),
            ),
            visaType: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Employee Visa type. Must match one of the system coded values.<br  /> Max length: 100',
                }),
                t.Null(),
              ]),
            ),
            workAuthorization: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Employee work authorization. Must match one of the system coded values.<br  /> Max length: 100',
                }),
                t.Null(),
              ]),
            ),
            workUntil: t.Optional(
              t.Union([
                t.String({
                  description:
                    'End date of employee work eligibility.  Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
                }),
                t.Null(),
              ]),
            ),
          },
          { additionalProperties: false, description: 'The Work Eligibility model' },
        ),
        { maxItems: 1, description: 'Add I-9 work authorization information.' },
      ),
    ),
  },
  { additionalProperties: false, description: 'The staged employee model' },
)

export const StateTaxSchema = t.Object(
  {
    amount: t.Optional(
      t.Union([t.Number({ description: 'State tax code.<br  /> Max length: 50' }), t.Null()]),
    ),
    deductionsAmount: t.Optional(
      t.Number({
        description:
          'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
      }),
    ),
    dependentsAmount: t.Optional(
      t.Number({
        description:
          'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
      }),
    ),
    exemptions: t.Optional(
      t.Union([
        t.Number({ description: 'State tax exemptions value.<br  />Decimal (12,2)' }),
        t.Null(),
      ]),
    ),
    exemptions2: t.Optional(
      t.Union([
        t.Number({ description: 'State tax exemptions 2 value.<br  />Decimal (12,2)' }),
        t.Null(),
      ]),
    ),
    filingStatus: t.Optional(
      t.Union([
        t.String({
          description:
            'Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
        }),
        t.Null(),
      ]),
    ),
    higherRate: t.Optional(
      t.Boolean({
        description:
          'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
      }),
    ),
    otherIncomeAmount: t.Optional(
      t.Number({
        description:
          'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
      }),
    ),
    percentage: t.Optional(
      t.Union([t.Number({ description: 'State Tax percentage. <br  />Decimal (12,2)' }), t.Null()]),
    ),
    specialCheckCalc: t.Optional(
      t.Union([
        t.String({
          description:
            'Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br  />Max length: 10',
        }),
        t.Null(),
      ]),
    ),
    taxCalculationCode: t.Optional(
      t.Union([
        t.String({
          description:
            'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
        }),
        t.Null(),
      ]),
    ),
    taxCode: t.Optional(
      t.Union([t.String({ description: 'State tax code.<br  /> Max length: 50' }), t.Null()]),
    ),
    w4FormYear: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The state W4 form year <br  />Integer',
      }),
    ),
  },
  { additionalProperties: false, description: 'The State Tax model' },
)

export const TrackingNumberResponseSchema = t.Object(
  { trackingNumber: t.Optional(t.String({ description: 'The unique tracking number' })) },
  { description: 'The Tracking Number Response model' },
)

import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AddClientSecretSchema = type({
  code: type('string').describe(
    "A value sent with the 'ACTION NEEDED: Web Link API Credentials Expiring Soon.' email notification.",
  ),
}).describe('The Add Client Secret Request Model')

export type AddClientSecret = typeof AddClientSecretSchema.infer

export const AdditionalRateSchema = type({
  'changeReason?': type('string | null').describe(
    'Not required. If populated, must match one of the system coded values available in the Additional Rates Change Reason drop down.<br />',
  ),
  'costCenter1?': type('string | null').describe(
    'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 1 drop down. This cell must be in a text format.<br />',
  ),
  'costCenter2?': type('string | null').describe(
    'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 2 drop down. This cell must be in a text format.<br />',
  ),
  'costCenter3?': type('string | null').describe(
    'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 3 drop down. This cell must be in a text format.<br />',
  ),
  'effectiveDate?': type('string | null').describe(
    'Required. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
  ),
  'endCheckDate?': type('string | null').describe(
    'Not required. Must match one of the system coded check dates available in the Additional Rates End Check Date drop down. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
  ),
  'job?': type('string | null').describe(
    'Not required. If populated, must match one of the system coded values available in the Additional Rates Job drop down.<br />',
  ),
  'rate?': type('number | null').describe(
    'Required. Enter dollar amount that corresponds to the Per selection.<br />',
  ),
  'rateCode?': type('string | null').describe(
    'Required. If populated, must match one of the system coded values available in the Additional Rates Rate Code drop down.<br />',
  ),
  'rateNotes?': type('string | null').describe('Not required.<br  />Max length: 4000<br />'),
  'ratePer?': type('string | null').describe('Required. Valid values are HOUR or WEEK.<br />'),
  'shift?': type('string | null').describe(
    'Not required. If populated, must match one of the system coded values available in the Additional Rates Shift drop down.<br />',
  ),
  '+': 'reject',
}).describe('The additional pay rate model')

export type AdditionalRate = typeof AdditionalRateSchema.infer

export const BenefitSetupSchema = type({
  'benefitClass?': type('string | null').describe(
    'Benefit Class code. Values are configured in Web Pay Company > Setup > Benefits > Classes.<br  />Max length: 30',
  ),
  'benefitClassEffectiveDate?': type('string | null').describe(
    'Date when Benefit Class takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
  ),
  'benefitSalary?': type('number | null').describe(
    'Salary used to configure benefits.<br  />Decimal(12,2)',
  ),
  'benefitSalaryEffectiveDate?': type('string | null').describe(
    'Date when Benefit Salary takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
  ),
  'doNotApplyAdministrativePeriod?': type('boolean | null').describe(
    'Applicable only for HR Enhanced clients and Benefit Classes with ACA Employment Type of Full Time.',
  ),
  'isMeasureAcaEligibility?': type('boolean | null').describe(
    'Only valid for HR Enhanced clients and Benefit Classes that are ACA Employment Type of Full Time.',
  ),
  '+': 'reject',
}).describe('The benefit setup model')

export type BenefitSetup = typeof BenefitSetupSchema.infer

export const ClientCredentialsResponseSchema = type({
  'clientSecret?': type('string | null').describe("The client's secret"),
  'clientSecretExpirationDate?': type('string | null').describe(
    "The client's secret expiration date",
  ),
  '+': 'reject',
}).describe('The Client Credentials Response Model')

export type ClientCredentialsResponse = typeof ClientCredentialsResponseSchema.infer

export const CompanyCodesSchema = type({
  'code?': type('string | null').describe('Code.<br  /> Max length: 40'),
  'description?': type('string | null').describe('Description. <br  /> Max length: 150'),
  '+': 'reject',
}).describe('The Company Codes model')

export type CompanyCodes = typeof CompanyCodesSchema.infer

export const CustomFieldDefinitionSchema = type({
  'category?': type('string').describe('The custom field category.'),
  'defaultValue?': type('string').describe('Specifies the default value of the custom field.'),
  'isRequired?': type('boolean').describe('Indicates whether the custom field is required.'),
  'label?': type('string').describe('The custom field label.'),
  'type?': type('string').describe('The custom field type.'),
  'values?': type(
    type({
      'code?': type('string').describe('The custom field code.'),
      'description?': type('string').describe('The custom field description.'),
    }).describe(''),
  )
    .array()
    .describe('A set of values that are applicable to the custom field.'),
}).describe('')

export type CustomFieldDefinition = typeof CustomFieldDefinitionSchema.infer

export const DirectDepositSchema = type({
  'additionalDirectDeposit?': type(
    type({
      'accountNumber?': type('string | null').describe(
        'Account number, entered without special characters and spaces. <br  />Max length: 17<br />',
      ),
      'accountType?': type('string | null').describe(
        'Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br   />Max length: 1<br />',
      ),
      'amount?': type('number | null').describe(
        'Amount value to be deposited to the account.<br  />Decimal (12,2)<br />',
      ),
      'amountType?': type('string | null').describe(
        'Amount type to indicate the context of the amount. Common values are *F* (FLAT), *F-* (Net Minus), *P* (Percent). <br  /> Max length: 5<br />',
      ),
      'blockSpecial?': type('boolean | null').describe(
        'Indicates if direct deposit should be blocked when special check types such as Bonus are processed.<br />',
      ),
      'isSkipPreNote?': type('boolean | null').describe(
        'Indicates if account will not pre-note.<br />',
      ),
      'nameOnAccount?': type('string | null').describe(
        "Name on the bank account. Defaults to employee's name. <br  />Max length: 30<br />",
      ),
      'preNoteDate?': type('string | null').describe(
        'Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
      ),
      'routingNumber?': type('string | null').describe(
        'ABA Transit Routing Number, entered without dashes or spaces. <br  />Max length: 9<br />',
      ),
      '+': 'reject',
    }).describe('The additional direct deposit model'),
  )
    .array()
    .describe('Additional Direct Deposits that are not the main Direct Deposit.'),
  'mainDirectDeposit?': type({
    'accountNumber?': type('string | null').describe(
      'Account number, entered without special characters and spaces. <br  />Max length: 17',
    ),
    'accountType?': type('string | null').describe(
      'Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br   />Max length: 1',
    ),
    'blockSpecial?': type('boolean | null').describe(
      'Indicates if direct deposit should be blocked when special check types such as Bonus are processed.<br />',
    ),
    'isSkipPreNote?': type('boolean | null').describe('Indicates if account will not pre-note.'),
    'nameOnAccount?': type('string | null').describe(
      "Name on the bank account. Defaults to employee's name. <br  />Max length: 30<br />",
    ),
    'preNoteDate?': type('string | null').describe(
      'Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
    ),
    'routingNumber?': type('string | null').describe(
      'ABA Transit Routing Number, entered without dashes or spaces. <br  />Max length: 9',
    ),
    '+': 'reject',
  }).describe('The main Direct Deposit account.'),
  '+': 'reject',
}).describe('The Direct Deposit model')

export type DirectDeposit = typeof DirectDepositSchema.infer

export const EarningSchema = type({
  'agency?': type('string | null').describe(
    'Third-party agency associated with earning. Must match Company setup.<br  />Max length: 10',
  ),
  'amount?': type('number | null').describe(
    'Value that matches CalculationCode to add to gross wages. For percentage (%), enter whole number (10 = 10%).  <br  />Decimal(12,2)',
  ),
  'annualMaximum?': type('number | null').describe(
    'Year to Date dollar amount not to be exceeded for an earning in the calendar year. Used only with company driven maximums. <br  />Decimal(12,2)',
  ),
  'calculationCode?': type('string | null').describe(
    'Defines how earnings are calculated. Common values are *% (percentage of gross), flat (flat dollar amount)*. Defaulted to the Company setup calcCode for earning. <br  />Max length: 20',
  ),
  'costCenter1?': type('string | null').describe(
    'Cost Center associated with earning. Must match Company setup.<br  /> Max length: 10',
  ),
  'costCenter2?': type('string | null').describe(
    'Cost Center associated with earning. Must match Company setup.<br  /> Max length: 10',
  ),
  'costCenter3?': type('string | null').describe(
    'Cost Center associated with earning. Must match Company setup.<br  /> Max length: 10',
  ),
  earningCode: type('string | null').describe(
    'Earning code. Must match Company setup. <br  />Max length: 10',
  ),
  'effectiveDate?': type('string | null').describe(
    'Date earning is active. Defaulted to run date or check date based on Company setup. Common formats are MM-DD-CCYY, CCYY-MM-DD.',
  ),
  'endDate?': type('string | null').describe(
    'Stop date of an earning. Common formats are MM-DD-CCYY, CCYY-MM-DD.',
  ),
  'frequency?': type('string | null').describe(
    'Needed if earning is applied differently from the payroll frequency (one time earning for example).<br  /> Max length: 5',
  ),
  'goal?': type('number | null').describe(
    'Dollar amount. The employee earning will stop when the goal amount is reached.<br  /> Decimal(12,2)',
  ),
  'hoursOrUnits?': type('number | null').describe(
    'The value is used in conjunction with the Rate field. When entering Group Term Life Insurance (GTL), it should contain the full amount of the group term life insurance policy. <br  /> Decimal(12,2)',
  ),
  'isSelfInsured?': type('boolean | null').describe(
    'Used for ACA. If not entered, defaulted to Company earning setup.',
  ),
  'jobCode?': type('string | null').describe(
    'Job code associated with earnings. Must match Company setup.<br  /> Max length: 20',
  ),
  'miscellaneousInfo?': type('string | null').describe(
    'Information to print on the check stub if agency is set up for this earning. <br  />Max length: 50',
  ),
  'paidTowardsGoal?': type('number | null').describe(
    'Amount already paid to employee toward goal. <br  /> Decimal(12,2)',
  ),
  'payPeriodMaximum?': type('number | null').describe(
    'Maximum amount of the earning on a single paycheck. <br  /> Decimal(12,2)',
  ),
  'payPeriodMinimum?': type('number | null').describe(
    'Minimum amount of the earning on a single paycheck. <br  /> Decimal(12,2)',
  ),
  'rate?': type('number | null').describe(
    'Rate is used in conjunction with the hoursOrUnits field. <br  /> Decimal(12,2)',
  ),
  'rateCode?': type('string | null').describe(
    'Rate Code applies to additional pay rates entered for an employee. Must match Company setup. <br  /> Max length: 10',
  ),
  startDate: type('string | null').describe(
    'Start date of an earning based on payroll calendar. Common formats are MM-DD-CCYY, CCYY-MM-DD.',
  ),
  '+': 'reject',
}).describe('The employee earning model')

export type Earning = typeof EarningSchema.infer

export const EmergencyContactSchema = type({
  'address1?': type('string | null').describe('1st address line.'),
  'address2?': type('string | null').describe('2nd address line.'),
  'city?': type('string | null').describe('City.'),
  'country?': type('string | null').describe('County.'),
  'county?': type('string | null').describe(
    'Country.  Must be a valid 3 character country code.  Common values are *USA* (United States), *CAN* (Canada).',
  ),
  'email?': type('string | null').describe('Contact email.  Must be valid email address format.'),
  firstName: type('string | null').describe('Required. Contact first name. <br  />Max length: 40'),
  'homePhone?': type('string | null').describe(
    'Contact Home Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
  ),
  lastName: type('string | null').describe('Required. Contact last name. <br  />Max length: 40'),
  'mobilePhone?': type('string | null').describe(
    'Contact Mobile Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
  ),
  'notes?': type('string | null').describe('Notes. <br  />Max length: 1000'),
  'pager?': type('string | null').describe(
    'Contact Pager.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
  ),
  'primaryPhone?': type('string | null').describe(
    'Required. Contact primary phone type.  Must match Company setup.  Valid  values are H (Home), M (Mobile), P (Pager), W (Work)',
  ),
  'priority?': type('string | null').describe(
    'Required. Contact priority. Valid values are *P* (Primary) or *S* (Secondary).',
  ),
  'relationship?': type('string | null').describe(
    'Required. Contact relationship.  Must match Company setup.  Common values are Spouse, Mother, Father.',
  ),
  'state?': type('string | null').describe(
    'State or Province.  If U.S. address, must be valid 2 character state code.  Common values are *IL* (Illinois), *CA* (California).',
  ),
  'syncEmployeeInfo?': type('boolean').describe('Valid values are *true* or *false*.'),
  'workExtension?': type('string | null').describe('Work Extension.'),
  'workPhone?': type('string | null').describe(
    'Contact Work Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
  ),
  'zip?': type('string | null').describe(
    'Postal code.  If U.S. address, must be a valid zip code.',
  ),
  '+': 'reject',
}).describe('The emergency contact model')

export type EmergencyContact = typeof EmergencyContactSchema.infer

export const EmployeeSchema = type({
  'additionalDirectDeposit?': type(
    type(
      type({
        'accountNumber?': type('string | null').describe(
          'Account number, entered without special characters and spaces. <br  />Max length: 17<br />',
        ),
        'accountType?': type('string | null').describe(
          'Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br   />Max length: 1<br />',
        ),
        'amount?': type('number | null').describe(
          'Amount value to be deposited to the account.<br  />Decimal (12,2)<br />',
        ),
        'amountType?': type('string | null').describe(
          'Amount type to indicate the context of the amount. Common values are *F* (FLAT), *F-* (Net Minus), *P* (Percent). <br  /> Max length: 5<br />',
        ),
        'blockSpecial?': type('boolean | null').describe(
          'Indicates if direct deposit should be blocked when special check types such as Bonus are processed.<br />',
        ),
        'isSkipPreNote?': type('boolean | null').describe(
          'Indicates if account will not pre-note.<br />',
        ),
        'nameOnAccount?': type('string | null').describe(
          "Name on the bank account. Defaults to employee's name. <br  />Max length: 30<br />",
        ),
        'preNoteDate?': type('string | null').describe(
          'Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
        ),
        'routingNumber?': type('string | null').describe(
          'ABA Transit Routing Number, entered without dashes or spaces. <br  />Max length: 9<br />',
        ),
        '+': 'reject',
      }).describe('The additional direct deposit model'),
    ).array(),
  )
    .and(type('unknown[] <= 19'))
    .describe(
      'Add up to 19 direct deposit accounts in addition to the main direct deposit account. IMPORTANT: A direct deposit update will remove ALL existing main and additional direct deposit information in WebPay and replace with information provided on the request. GET API will not return direct deposit data.',
    ),
  'additionalRate?': type(
    type({
      'changeReason?': type('string | null').describe(
        'Not required. If populated, must match one of the system coded values available in the Additional Rates Change Reason drop down.<br />',
      ),
      'costCenter1?': type('string | null').describe(
        'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 1 drop down. This cell must be in a text format.<br />',
      ),
      'costCenter2?': type('string | null').describe(
        'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 2 drop down. This cell must be in a text format.<br />',
      ),
      'costCenter3?': type('string | null').describe(
        'Not required. Valid values must match one of the system coded cost centers available in the Additional Rates Cost Center level 3 drop down. This cell must be in a text format.<br />',
      ),
      'effectiveDate?': type('string | null').describe(
        'Required. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
      ),
      'endCheckDate?': type('string | null').describe(
        'Not required. Must match one of the system coded check dates available in the Additional Rates End Check Date drop down. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
      ),
      'job?': type('string | null').describe(
        'Not required. If populated, must match one of the system coded values available in the Additional Rates Job drop down.<br />',
      ),
      'rate?': type('number | null').describe(
        'Required. Enter dollar amount that corresponds to the Per selection.<br />',
      ),
      'rateCode?': type('string | null').describe(
        'Required. If populated, must match one of the system coded values available in the Additional Rates Rate Code drop down.<br />',
      ),
      'rateNotes?': type('string | null').describe('Not required.<br  />Max length: 4000<br />'),
      'ratePer?': type('string | null').describe('Required. Valid values are HOUR or WEEK.<br />'),
      'shift?': type('string | null').describe(
        'Not required. If populated, must match one of the system coded values available in the Additional Rates Shift drop down.<br />',
      ),
      '+': 'reject',
    }).describe('The additional pay rate model'),
  )
    .array()
    .describe('Add Additional Rates.'),
  'benefitSetup?': type({
    'benefitClass?': type('string | null').describe(
      'Benefit Class code. Values are configured in Web Pay Company > Setup > Benefits > Classes.<br  />Max length: 30',
    ),
    'benefitClassEffectiveDate?': type('string | null').describe(
      'Date when Benefit Class takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
    ),
    'benefitSalary?': type('number | null').describe(
      'Salary used to configure benefits.<br  />Decimal(12,2)',
    ),
    'benefitSalaryEffectiveDate?': type('string | null').describe(
      'Date when Benefit Salary takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
    ),
    'doNotApplyAdministrativePeriod?': type('boolean | null').describe(
      'Applicable only for HR Enhanced clients and Benefit Classes with ACA Employment Type of Full Time.',
    ),
    'isMeasureAcaEligibility?': type('boolean | null').describe(
      'Only valid for HR Enhanced clients and Benefit Classes that are ACA Employment Type of Full Time.',
    ),
    '+': 'reject',
  }).describe(
    ' Add or update setup values used for employee benefits integration, insurance plan settings, and ACA reporting.',
  ),
  'birthDate?': type('string | null').describe(
    'Employee birthdate. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
  ),
  'coEmpCode?': type('string | null').describe('Unique idenifier for SSO.<br  />Max length: 20'),
  'companyFEIN?': type('string | null').describe(
    'Company FEIN as defined in Web Pay, applicable with GET requests only.<br  /> Max length: 20',
  ),
  'companyName?': type('string | null').describe(
    'Company name as defined in Web Pay, applicable with GET requests only.<br  /> Max length: 50',
  ),
  'currency?': type('string | null').describe(
    'Employee is paid in this currency. <br  />Max length: 30',
  ),
  'customBooleanFields?': type(
    type(
      type({
        category: type("'PayrollAndHR'").describe(
          "The custom field category.  Acceptable value is 'PayrollAndHR'.",
        ),
        label: type('string | null').describe(
          'The custom field label whose value is to be added/updated. Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
        ),
        value: type('boolean | null').describe('The custom boolean field value.'),
        '+': 'reject',
      }).describe(''),
    ).array(),
  )
    .and(type('unknown[] <= 8'))
    .describe('Up to 8 custom fields of boolean (checkbox) type value.'),
  'customDateFields?': type(
    type(
      type({
        category: type("'PayrollAndHR'").describe(
          "The custom field category.  Acceptable value is 'PayrollAndHR'.",
        ),
        label: type('string | null').describe(
          'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
        ),
        value: type('string | null').describe(
          'The custom date field value.  Common formats include MM-DD-CCYY, CCYY-MM-DD.',
        ),
        '+': 'reject',
      }).describe(''),
    ).array(),
  )
    .and(type('unknown[] <= 8'))
    .describe('Up to 8 custom fields of the date type value.'),
  'customDropDownFields?': type(
    type(
      type({
        category: type("'PayrollAndHR'").describe(
          "The custom field category.  Acceptable value is 'PayrollAndHR'.",
        ),
        label: type('string | null').describe(
          'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
        ),
        value: type('string | null').describe(
          'The custom dropdown field value.  Values are configured in Web Pay Company > Setup > List Values > Lookup Values > Custom Fields: PayrollAndHR.  Max length: 10.',
        ),
        '+': 'reject',
      }).describe(''),
    ).array(),
  )
    .and(type('unknown[] <= 8'))
    .describe('Up to 8 custom fields of the dropdown type value.'),
  'customNumberFields?': type(
    type(
      type({
        category: type("'PayrollAndHR'").describe(
          "The custom field category.  Acceptable value is 'PayrollAndHR'.",
        ),
        label: type('string | null').describe(
          'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
        ),
        value: type('number | null').describe('The custom number field value.  Decimal (18,6).'),
        '+': 'reject',
      }).describe(''),
    ).array(),
  )
    .and(type('unknown[] <= 8'))
    .describe('Up to 8 custom fields of numeric type value.'),
  'customTextFields?': type(
    type(
      type({
        category: type("'PayrollAndHR'").describe(
          "The custom field category.  Acceptable value is 'PayrollAndHR'.",
        ),
        label: type('string | null').describe(
          'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
        ),
        value: type('string | null').describe('The custom text field value.  Max length: 255.'),
        '+': 'reject',
      }).describe(''),
    ).array(),
  )
    .and(type('unknown[] <= 8'))
    .describe('Up to 8 custom fields of text type value.'),
  'departmentPosition?': type({
    'changeReason?': type('string | null').describe(
      'Employee department/position change reason. Must match Company setup. <br  />Max length: 15',
    ),
    'clockBadgeNumber?': type('string | null').describe(
      'Employee clock badge number. Defaults to employeeId. <br  />Max length: 10',
    ),
    'costCenter1?': type('string | null').describe(
      'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
    ),
    'costCenter2?': type('string | null').describe(
      'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
    ),
    'costCenter3?': type('string | null').describe(
      'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
    ),
    'effectiveDate?': type('string | null').describe(
      'The date the position takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
    ),
    'employeeType?': type('string | null').describe(
      'Employee current employment type. Common values *RFT (Regular Full Time), RPT (Regular Part Time), SNL (Seasonal), TFT (Temporary Full Time), TPT (Temporary Part Time)*. <br  />Max length: 10',
    ),
    'equalEmploymentOpportunityClass?': type('string | null').describe(
      'Values are configured in Company > Setup > HR > EEO Classes.<br  /> Max length: 10',
    ),
    'isMinimumWageExempt?': type('boolean | null').describe(
      'Indicates if employee is exempt from minimum wage.',
    ),
    'isOvertimeExempt?': type('boolean | null').describe(
      'Indicates if employee is exempt from overtime.',
    ),
    'isSupervisorReviewer?': type('boolean | null').describe(
      'Indicates if employee is a supervisor or reviewer.',
    ),
    'isUnionDuesCollected?': type('boolean | null').describe(
      'Indicates if union dues are collected.',
    ),
    'isUnionInitiationCollected?': type('boolean | null').describe(
      'Indicates if initiations fees are collected.',
    ),
    'jobTitle?': type('string | null').describe(
      'Employee current job title. <br  />Max length: 50',
    ),
    'payGroup?': type('string | null').describe(
      'Employee pay group. Must match Company setup. <br  /> Max length: 20',
    ),
    'positionCode?': type('string | null').describe(
      'Employee position code. Must match Company setup.<br  />Max length: 20',
    ),
    'reviewerCompanyNumber?': type('string | null').describe(
      'Company number of reviewer.<br />Max length: 9',
    ),
    'reviewerEmployeeId?': type('string | null').describe(
      'Employee id of the reviewer.<br />Max length: 10',
    ),
    'shift?': type('string | null').describe('Employee work shift.<br  />Max length: 255'),
    'supervisorCompanyNumber?': type('string | null').describe(
      "Supervisor's company number. Defaults to employee company number.<br  />Max length: 9",
    ),
    'supervisorEmployeeId?': type('string | null').describe(
      'EmployeeId of the supervisor. <br  />Max length: 10',
    ),
    'tipped?': type('string | null').describe('Indicates if employee receives tips.'),
    'unionAffiliationDate?': type('string | null').describe(
      'Employee union affiliation effective date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
    ),
    'unionCode?': type('string | null').describe(
      'Employee union code. Must match Company setup. <br  />Max length: 10',
    ),
    'unionPosition?': type('string | null').describe(
      'Employee union position. Must match Company setup. <br  />Max length: 30',
    ),
    'workersCompensation?': type('string | null').describe(
      'Employee worker compensation code. Must match Company setup.<br  /> Max length: 10',
    ),
    '+': 'reject',
  }).describe(
    'Add or update home department cost center, position, supervisor, reviewer, employment type, EEO class, pay settings, and union information.',
  ),
  'disabilityDescription?': type('string | null').describe(
    'Indicates if employee has disability status.',
  ),
  'emergencyContacts?': type(
    type({
      'address1?': type('string | null').describe('1st address line.'),
      'address2?': type('string | null').describe('2nd address line.'),
      'city?': type('string | null').describe('City.'),
      'country?': type('string | null').describe('County.'),
      'county?': type('string | null').describe(
        'Country.  Must be a valid 3 character country code.  Common values are *USA* (United States), *CAN* (Canada).',
      ),
      'email?': type('string | null').describe(
        'Contact email.  Must be valid email address format.',
      ),
      firstName: type('string | null').describe(
        'Required. Contact first name. <br  />Max length: 40',
      ),
      'homePhone?': type('string | null').describe(
        'Contact Home Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
      ),
      lastName: type('string | null').describe(
        'Required. Contact last name. <br  />Max length: 40',
      ),
      'mobilePhone?': type('string | null').describe(
        'Contact Mobile Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
      ),
      'notes?': type('string | null').describe('Notes. <br  />Max length: 1000'),
      'pager?': type('string | null').describe(
        'Contact Pager.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
      ),
      'primaryPhone?': type('string | null').describe(
        'Required. Contact primary phone type.  Must match Company setup.  Valid  values are H (Home), M (Mobile), P (Pager), W (Work)',
      ),
      'priority?': type('string | null').describe(
        'Required. Contact priority. Valid values are *P* (Primary) or *S* (Secondary).',
      ),
      'relationship?': type('string | null').describe(
        'Required. Contact relationship.  Must match Company setup.  Common values are Spouse, Mother, Father.',
      ),
      'state?': type('string | null').describe(
        'State or Province.  If U.S. address, must be valid 2 character state code.  Common values are *IL* (Illinois), *CA* (California).',
      ),
      'syncEmployeeInfo?': type('boolean').describe('Valid values are *true* or *false*.'),
      'workExtension?': type('string | null').describe('Work Extension.'),
      'workPhone?': type('string | null').describe(
        'Contact Work Phone.  Valid phone format  *(###) #######* or *######-####* or *### ### ####* or *##########* or, if international, starts with *+#*, only spaces and digits allowed.',
      ),
      'zip?': type('string | null').describe(
        'Postal code.  If U.S. address, must be a valid zip code.',
      ),
      '+': 'reject',
    }).describe('The emergency contact model'),
  )
    .array()
    .describe('Add or update Emergency Contacts.'),
  'employeeId?': type('string | null').describe(
    'Leave blank to have Web Pay automatically assign the next available employee ID.<br  />Max length: 9',
  ),
  'ethnicity?': type('string | null').describe('Employee ethnicity.<br  /> Max length: 10'),
  'federalTax?': type({
    'amount?': type('number | null').describe('Tax amount. <br  />Decimal (12,2)'),
    'deductionsAmount?': type('number').describe(
      'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
    ),
    'dependentsAmount?': type('number').describe(
      'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
    ),
    'exemptions?': type('number | null').describe(
      'Federal tax exemptions value. <br  />Decimal (12,2)',
    ),
    'filingStatus?': type('string | null').describe(
      'Employee federal filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
    ),
    'higherRate?': type('boolean').describe(
      'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
    ),
    'otherIncomeAmount?': type('number').describe(
      'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
    ),
    'percentage?': type('number | null').describe('Tax percentage. <br  />Decimal (12,2)'),
    'taxCalculationCode?': type('string | null').describe(
      'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
    ),
    'w4FormYear?': type('number.integer').describe('The federal W4 form year <br  />Integer'),
    '+': 'reject',
  }).describe(
    'Add or update federal tax amount type (taxCalculationCode), amount or percentage, filing status, and exemptions.',
  ),
  'firstName?': type('string | null').describe('Employee first name. <br  />Max length: 40'),
  'gender?': type('string | null').describe(
    'Employee gender. Common values *M* (Male), *F* (Female). <br  />Max length: 1',
  ),
  'homeAddress?': type({
    'address1?': type('string | null').describe('1st address line.<br  /> Max length: 40'),
    'address2?': type('string | null').describe('2nd address line. <br  /> Max length: 40'),
    'city?': type('string | null').describe('City.<br  /> Max length: 40'),
    'country?': type('string | null').describe('Country.<br  /> Max length: 30'),
    'county?': type('string | null').describe('County.<br  /> Max length: 30'),
    'emailAddress?': type('string | null').describe('Email. <br  />Max length: 50'),
    'mobilePhone?': type('string | null').describe('Mobile phone number.<br  /> Max length: 20'),
    'phone?': type('string | null').describe('Phone number.<br  /> Max length: 20'),
    'postalCode?': type('string | null').describe('Postal code.<br  /> Max length: 10'),
    'state?': type('string | null').describe('State or province.<br  /> Max length: 2'),
    '+': 'reject',
  }).describe("Add or update employee's home address, personal phone numbers, and personal email."),
  'isHighlyCompensated?': type('boolean').describe(
    'Indicates if employee meets the highly compensated employee criteria.',
  ),
  'isSmoker?': type('boolean').describe('Indicates if employee is a smoker.'),
  'lastName?': type('string | null').describe('Employee last name. <br  />Max length: 40'),
  'localTax?': type(
    type(
      type({
        'exemptions?': type('number | null').describe(
          'Local tax exemptions value.<br  />Decimal (12,2)',
        ),
        'exemptions2?': type('number | null').describe(
          'Local tax exemptions 2 value.<br  />Decimal (12,2)',
        ),
        'filingStatus?': type('string | null').describe(
          'Employee local tax filing status. Must match specific local tax setup. <br  /> Max length: 50',
        ),
        'residentPSD?': type('string | null').describe(
          'Resident PSD (political subdivision code) applicable in PA. Must match Company setup.<br  /> Max length: 9',
        ),
        'taxCode?': type('string | null').describe('Local tax code.<br  />Max length: 50'),
        'workPSD?': type('string | null').describe(
          'Work location PSD. Must match Company setup. <br  /> Max length: 9',
        ),
        '+': 'reject',
      }).describe('The Local Tax model'),
    ).array(),
  )
    .and(type('unknown[] <= 5'))
    .describe(
      'Add, update, or delete local tax code, filing status, and exemptions including  PA-PSD taxes.',
    ),
  'mainDirectDeposit?': type({
    'accountNumber?': type('string | null').describe(
      'Account number, entered without special characters and spaces. <br  />Max length: 17',
    ),
    'accountType?': type('string | null').describe(
      'Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br   />Max length: 1',
    ),
    'blockSpecial?': type('boolean | null').describe(
      'Indicates if direct deposit should be blocked when special check types such as Bonus are processed.<br />',
    ),
    'isSkipPreNote?': type('boolean | null').describe('Indicates if account will not pre-note.'),
    'nameOnAccount?': type('string | null').describe(
      "Name on the bank account. Defaults to employee's name. <br  />Max length: 30<br />",
    ),
    'preNoteDate?': type('string | null').describe(
      'Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
    ),
    'routingNumber?': type('string | null').describe(
      'ABA Transit Routing Number, entered without dashes or spaces. <br  />Max length: 9',
    ),
    '+': 'reject',
  }).describe(
    'Add the main direct deposit account. After deposits are made to any additional direct deposit accounts, the remaining net check is deposited in the main direct deposit account. IMPORTANT: A direct deposit update will remove ALL existing main and additional direct deposit information in WebPay and replace with what is provided on the request. GET API will not return direct deposit data.',
  ),
  'maritalStatus?': type('string | null').describe(
    'Employee marital status. Common values *D (Divorced), M (Married), S (Single), W (Widowed)*. <br  />Max length: 10',
  ),
  'middleName?': type('string | null').describe('Employee middle name.<br  /> Max length: 20'),
  'nonPrimaryStateTax?': type({
    'amount?': type('number | null').describe('State tax code.<br  /> Max length: 50'),
    'deductionsAmount?': type('number').describe(
      'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
    ),
    'dependentsAmount?': type('number').describe(
      'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
    ),
    'exemptions?': type('number | null').describe(
      'State tax exemptions value.<br  />Decimal (12,2)',
    ),
    'exemptions2?': type('number | null').describe(
      'State tax exemptions 2 value.<br  />Decimal (12,2)',
    ),
    'filingStatus?': type('string | null').describe(
      'Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
    ),
    'higherRate?': type('boolean').describe(
      'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
    ),
    'otherIncomeAmount?': type('number').describe(
      'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
    ),
    'percentage?': type('number | null').describe('State Tax percentage. <br  />Decimal (12,2)'),
    'reciprocityCode?': type('string | null').describe(
      'Non-primary state tax reciprocity code.<br  /> Max length: 50',
    ),
    'specialCheckCalc?': type('string | null').describe(
      'Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br  />Max length: 10',
    ),
    'taxCalculationCode?': type('string | null').describe(
      'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
    ),
    'taxCode?': type('string | null').describe('State tax code.<br  /> Max length: 50'),
    'w4FormYear?': type('number.integer').describe('The state W4 form year <br  />Integer'),
    '+': 'reject',
  }).describe(
    'Add or update non-primary state tax code, amount type (taxCalculationCode), amount or percentage, filing status, exemptions, supplemental check (specialCheckCalc), and reciprocity code information.',
  ),
  'ownerPercent?': type('number | null').describe(
    "Percentage of employee's ownership in the company, entered as a whole number. <br  /> Decimal (12,2)",
  ),
  'preferredName?': type('string | null').describe(
    'Employee preferred display name.<br  /> Max length: 20',
  ),
  'primaryPayRate?': type({
    'annualSalary?': type('number | null').describe('Employee annual salary.<br />Decimal (12,6)'),
    'baseRate?': type('number | null').describe(
      'Employee base rate, used for Hourly employees. <br  />Decimal (12,6)',
    ),
    'beginCheckDate?': type('string | null').describe(
      'The date of the first check on which the new pay rate will appear. This value is only applicable when updating an existing employee. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
    ),
    'changeReason?': type('string | null').describe(
      'Pay rate change reason.<br  /> Max length: 30',
    ),
    'defaultHours?': type('number | null').describe(
      'Employee default hours consistently worked. If autoPayType is set to D, employee will be paid hourly base rate for the defaultHours. <br  />Decimal (12,2)',
    ),
    'effectiveDate?': type('string | null').describe(
      "The date the employee's pay rate takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.",
    ),
    'isAutoPay?': type('boolean | null').describe(
      'If set to *True*, employee will be paid automatically using deafultHours.',
    ),
    'payFrequency?': type('string | null').describe(
      'Employee current pay frequency. Common values are *A (Annual), B (Bi-Weekly), D (Daily), M (Monthly), S (Semi-Monthly), Q (Quarterly), W (Weekly)*. <br  />Max length: 5',
    ),
    'payGrade?': type('string | null').describe(
      'Employee pay grade. Must match Company setup. <br  /> Max length: 10',
    ),
    'payRateNote?': type('string | null').describe(
      'Pay rate notes regarding employee.<br  /> Max length: 250',
    ),
    'payType?': type('string | null').describe(
      'Employee pay type (rate code). Valid values are *Hourly* or *Salary*. <br  />Max length: 10',
    ),
    'ratePer?': type('string | null').describe(
      'Employee base rate frequency used with payType Hourly. Common values are *Hour, Week*. Default is Hour. <br  />Max length: 10',
    ),
    'salary?': type('number | null').describe(
      'Employee gross salary per pay period used with payType Salary.<br  />Decimal (12,6)',
    ),
    '+': 'reject',
  }).describe('Add or update hourly or salary pay rate, effective date, and pay frequency.'),
  'primaryStateTax?': type({
    'amount?': type('number | null').describe('State tax code.<br  /> Max length: 50'),
    'deductionsAmount?': type('number').describe(
      'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
    ),
    'dependentsAmount?': type('number').describe(
      'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
    ),
    'exemptions?': type('number | null').describe(
      'State tax exemptions value.<br  />Decimal (12,2)',
    ),
    'exemptions2?': type('number | null').describe(
      'State tax exemptions 2 value.<br  />Decimal (12,2)',
    ),
    'filingStatus?': type('string | null').describe(
      'Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
    ),
    'higherRate?': type('boolean').describe(
      'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
    ),
    'otherIncomeAmount?': type('number').describe(
      'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
    ),
    'percentage?': type('number | null').describe('State Tax percentage. <br  />Decimal (12,2)'),
    'specialCheckCalc?': type('string | null').describe(
      'Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br  />Max length: 10',
    ),
    'taxCalculationCode?': type('string | null').describe(
      'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
    ),
    'taxCode?': type('string | null').describe('State tax code.<br  /> Max length: 50'),
    'w4FormYear?': type('number.integer').describe('The state W4 form year <br  />Integer'),
    '+': 'reject',
  }).describe(
    'Add or update primary state tax code, amount type (taxCalculationCode), amount or percentage, filing status, exemptions, and supplemental check (specialCheckCalc) information. Only one primary state is allowed. Sending an updated primary state will replace the current primary state.',
  ),
  'priorLastName?': type('string | null').describe(
    'Prior last name if applicable.<br  />Max length: 40',
  ),
  'salutation?': type('string | null').describe(
    'Employee preferred salutation. <br  />Max length: 10',
  ),
  'ssn?': type('string | null').describe(
    'Employee social security number. Leave it blank if valid social security number not available. <br  />Max length: 11',
  ),
  'status?': type({
    'adjustedSeniorityDate?': type('string | null').describe(
      'Adjusted seniority date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
    ),
    'changeReason?': type('string | null').describe(
      'Employee status change reason. Must match Company setup.<br  /> Max length: 15',
    ),
    'effectiveDate?': type('string | null').describe(
      'Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
    ),
    'employeeStatus?': type('string | null').describe(
      'Employee current work status. Common values are *A* (Active), *L* (Leave of Absence), *T* (Terminated). <br  />Max length: 20',
    ),
    'hireDate?': type('string | null').describe(
      'Employee hired date. Updates to hire date are not allowed and will be ignored. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
    ),
    'isEligibleForRehire?': type('boolean | null').describe(
      'Indicates if employee eligible for rehire.',
    ),
    'reHireDate?': type('string | null').describe(
      'Rehire date if employee is rehired.  Updates to re-hire date are not allowed and will be ignored. Common formats are *MM-DD-CCYY, CCYY-MM-DD*.',
    ),
    'statusType?': type('string | null').describe(
      'The Status Type associated with the Employee Status code. Each Employee Status  code for a company is assigned to one of the Status Type values of  A (Active), L (Leave of Absence), T (Terminated).',
    ),
    'terminationDate?': type('string | null').describe(
      'Employee termination date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
    ),
    '+': 'reject',
  }).describe(
    'Add or update employee status, change reason, effective date, and adjusted seniority date. Note that companies that are still in Implementation cannot hire future employees.',
  ),
  'suffix?': type('string | null').describe(
    'Employee name suffix. Common values are *Jr, Sr, II*.<br  />Max length: 30',
  ),
  'taxSetup?': type({
    'fitwExemptNotes?': type('string | null').describe(
      'Notes for FITW exemption.<br  /> Max length: 250',
    ),
    'fitwExemptReason?': type('string | null').describe(
      'Reason code for FITW exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
    ),
    'futaExemptNotes?': type('string | null').describe(
      'Notes for FUTA exemption.<br  /> Max length: 250',
    ),
    'futaExemptReason?': type('string | null').describe(
      'Reason code for FUTA exemption. Common values are *501* (5019c)(3) Organization), *IC* (Independent Contractor).<br  /> Max length: 30',
    ),
    'isEmployee943?': type('boolean').describe('Indicates if employee in agriculture or farming.'),
    'isPension?': type('boolean').describe('Indicates if employee is eligible for pension.'),
    'isStatutory?': type('boolean').describe('Indicates if employee is statutory.'),
    'medExemptNotes?': type('string | null').describe(
      'Notes for Medicare exemption.<br  /> Max length: 250',
    ),
    'medExemptReason?': type('string | null').describe(
      'Reason code for Medicare exemption. Common values are *501* (5019c)(3) Organization), *IC* (Independent Contractor).<br  /> Max length: 30',
    ),
    'sitwExemptNotes?': type('string | null').describe(
      'Notes for SITW exemption.<br  /> Max length: 250',
    ),
    'sitwExemptReason?': type('string | null').describe(
      'Reason code for SITW exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
    ),
    'ssExemptNotes?': type('string | null').describe(
      'Notes for Social Security exemption.<br  /> Max length: 250',
    ),
    'ssExemptReason?': type('string | null').describe(
      'Reason code for Social Security exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
    ),
    'suiExemptNotes?': type('string | null').describe(
      'Notes for SUI exemption.<br  /> Max length: 250',
    ),
    'suiExemptReason?': type('string | null').describe(
      'Reason code for SUI exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
    ),
    'suiState?': type('string | null').describe(
      'Employee SUI (State Unemployment Insurance) state. <br  />Max length: 2',
    ),
    'taxDistributionCode1099R?': type('string | null').describe(
      'Employee 1099R distribution code. Common values are *7* (Normal Distribution), *F* (Charitable Gift Annuity). <br  />Max length: 1',
    ),
    'taxForm?': type('string | null').describe(
      'Employee tax form for reporting income. Valid values are *W2, 1099M, 1099R*. Default is W2. <br  />Max length: 15',
    ),
    '+': 'reject',
  }).describe(
    'Add tax form, 1099 exempt reasons and notes, and 943 agricultural employee information. Once the employee receives wages, this information cannot be updated. Add or update SUI tax state, retirement plan, and statutory information.',
  ),
  'veteranDescription?': type('string | null').describe('Indicates if employee is a veteran.'),
  'webTime?': type({
    'badgeNumber?': type('string | null').describe(
      'Badge number usually issued for time and attendance system use. <br  />Max length: 50',
    ),
    'chargeRate?': type('number | null').describe(
      'Rate to be charged to third party for time worked by the employee. It is most commonly referenced in the Cost Center Charge, Cost Center Charge vs. Cost Reports, and the Customer Invoice time and attendance reports. <br  />Decimal (12,2)',
    ),
    'isTimeLaborEnabled?': type('boolean | null').describe(
      'If set to true, changes to employee data will be reflected in Web Time.',
    ),
    '+': 'reject',
  }).describe(
    'Add or update Web Time badge number and charge rate and synchronize Web Pay and Web Time employee data.',
  ),
  'workAddress?': type({
    'address1?': type('string | null').describe('1st address line.<br  /> Max length: 40'),
    'address2?': type('string | null').describe('2nd address line. <br  /> Max length: 40'),
    'city?': type('string | null').describe('City.<br  /> Max length: 40'),
    'country?': type('string | null').describe('Country.<br  /> Max length: 30'),
    'county?': type('string | null').describe('County.<br  /> Max length: 30'),
    'emailAddress?': type('string | null').describe('Email. <br  />Max length: 50'),
    'location?': type('string | null').describe('Work Location name. <br />Max length: 50'),
    'mailStop?': type('string | null').describe('Employee mail stop.<br  /> Max length: 10'),
    'mobilePhone?': type('string | null').describe('Mobile phone number.<br  /> Max length: 20'),
    'pager?': type('string | null').describe('Employee pager number.<br  /> Max length: 20'),
    'phone?': type('string | null').describe('Phone number.<br  /> Max length: 20'),
    'phoneExtension?': type('string | null').describe(
      'Phone number extension.<br  /> Max length: 10',
    ),
    'postalCode?': type('string | null').describe('Postal code.<br  /> Max length: 10'),
    'state?': type('string | null').describe('State or province.<br  /> Max length: 2'),
    '+': 'reject',
  }).describe(
    "Add or update employee's work address, phone numbers, and email. Work Location drop down field is not included.",
  ),
  'workEligibility?': type({
    'alienOrAdmissionDocumentNumber?': type('string | null').describe(
      "Employee USCIS or Admission Number. <br  /> Must be 7-10 characters and may begin with an 'A'",
    ),
    'attestedDate?': type('string | null').describe(
      'The date the I-9 Verification form was attested by Employer or Authorized representative. Common formats are *MM-DD-CCYY, CCYY-MM-DD*.',
    ),
    'countryOfIssuance?': type('string | null').describe(
      'If Foreign Passport number is provided, provide its country of issuance. Must match Paylocity setup.<br  /> Max length: 30',
    ),
    'foreignPassportNumber?': type('string | null').describe(
      'Foreign Passport Number.<br  /> Max length: 50',
    ),
    'i94AdmissionNumber?': type('string | null').describe(
      'Form I-94 admission number.<br  /> Must be 11 numeric characters',
    ),
    'i9DateVerified?': type('string | null').describe(
      'Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
    ),
    'i9Notes?': type('string | null').describe(
      "Notes regarding employee's i9.<br  /> Max length: 4000",
    ),
    'isI9Verified?': type('boolean | null').describe('Indicates if employee I9 is verified.'),
    'isSsnVerified?': type('boolean | null').describe('Indicates if employee SSN is verified.'),
    'ssnDateVerified?': type('string | null').describe(
      'The date of employer verification of employee SSN. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
    ),
    'ssnNotes?': type('string | null').describe(
      "Notes regarding employee's SSN.<br  /> Max length: 4000",
    ),
    'visaType?': type('string | null').describe(
      'Employee Visa type. Must match one of the system coded values.<br  /> Max length: 100',
    ),
    'workAuthorization?': type('string | null').describe(
      'Employee work authorization. Must match one of the system coded values.<br  /> Max length: 100',
    ),
    'workUntil?': type('string | null').describe(
      'End date of employee work eligibility.  Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
    ),
    '+': 'reject',
  }).describe('Add or update I-9 work authorization information.'),
  '+': 'reject',
}).describe('The employee model')

export type Employee = typeof EmployeeSchema.infer

export const EmployeeIdResponseSchema = type({
  'employeeId?': type('string').describe('The EmployeeId'),
}).describe('The EmployeeId Response Model')

export type EmployeeIdResponse = typeof EmployeeIdResponseSchema.infer

export const EmployeeInfoSchema = type({
  'employeeId?': type('string | null').describe('Employee Id.<br  /> Max length: 10'),
  'statusCode?': type('string | null').describe(
    'Employee current work status. Common values are *A* (Active), *L* (Leave of Absence), *T* (Terminated). <br  />Max length: 20',
  ),
  'statusTypeCode?': type('string | null').describe(
    'Employee current work status type. <br  />Max length: 10',
  ),
  '+': 'reject',
}).describe('The employee info model')

export type EmployeeInfo = typeof EmployeeInfoSchema.infer

export const ErrorSchema = type({
  'field?': type('string').describe(
    'The name of the field, or property in the request message that contains an error.',
  ),
  'message?': type('string').describe('The error message.'),
  'options?': type(
    type({
      'code?': type('string').describe('The code associated with this option.'),
      'description?': type('string').describe('The description of the option.'),
    }).describe('The error option model'),
  )
    .array()
    .describe(
      'A list of options associated with this error. These options may indicate valid values for the field, or property that contains an error.',
    ),
  'path?': type('string').describe(
    'The JSON path of the field, or property, that contains an error in the request message.',
  ),
}).describe('The error model')

export type Error = typeof ErrorSchema.infer

export const LocalTaxSchema = type({
  'exemptions?': type('number | null').describe('Local tax exemptions value.<br  />Decimal (12,2)'),
  'exemptions2?': type('number | null').describe(
    'Local tax exemptions 2 value.<br  />Decimal (12,2)',
  ),
  'filingStatus?': type('string | null').describe(
    'Employee local tax filing status. Must match specific local tax setup. <br  /> Max length: 50',
  ),
  'residentPSD?': type('string | null').describe(
    'Resident PSD (political subdivision code) applicable in PA. Must match Company setup.<br  /> Max length: 9',
  ),
  'taxCode?': type('string | null').describe('Local tax code.<br  />Max length: 50'),
  'workPSD?': type('string | null').describe(
    'Work location PSD. Must match Company setup. <br  /> Max length: 9',
  ),
  '+': 'reject',
}).describe('The Local Tax model')

export type LocalTax = typeof LocalTaxSchema.infer

export const NonPrimaryStateTaxSchema = type({
  'amount?': type('number | null').describe('State tax code.<br  /> Max length: 50'),
  'deductionsAmount?': type('number').describe(
    'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
  ),
  'dependentsAmount?': type('number').describe(
    'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
  ),
  'exemptions?': type('number | null').describe('State tax exemptions value.<br  />Decimal (12,2)'),
  'exemptions2?': type('number | null').describe(
    'State tax exemptions 2 value.<br  />Decimal (12,2)',
  ),
  'filingStatus?': type('string | null').describe(
    'Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
  ),
  'higherRate?': type('boolean').describe(
    'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
  ),
  'otherIncomeAmount?': type('number').describe(
    'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
  ),
  'percentage?': type('number | null').describe('State Tax percentage. <br  />Decimal (12,2)'),
  'reciprocityCode?': type('string | null').describe(
    'Non-primary state tax reciprocity code.<br  /> Max length: 50',
  ),
  'specialCheckCalc?': type('string | null').describe(
    'Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br  />Max length: 10',
  ),
  'taxCalculationCode?': type('string | null').describe(
    'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
  ),
  'taxCode?': type('string | null').describe('State tax code.<br  /> Max length: 50'),
  'w4FormYear?': type('number.integer').describe('The state W4 form year <br  />Integer'),
  '+': 'reject',
}).describe('The Non-Primary State Tax model')

export type NonPrimaryStateTax = typeof NonPrimaryStateTaxSchema.infer

export const PayStatementDetailsSchema = type({
  'amount?': type('number | null').describe('.<br />'),
  'checkDate?': type('string | null').describe('.<br />'),
  'det?': type('string | null').describe('.<br />'),
  'detCode?': type('string | null').describe('.<br />'),
  'detType?': type('string | null').describe('.<br />'),
  'eligibleCompensation?': type('number | null').describe('.<br />'),
  'hours?': type('number | null').describe('.<br />'),
  'rate?': type('number | null').describe('.<br />'),
  'transactionNumber?': type('number.integer').describe('<br />'),
  'transactionType?': type('string | null').describe('.<br />'),
  'year?': type('number.integer').describe('.<br />'),
  '+': 'reject',
}).describe('The pay statement details model')

export type PayStatementDetails = typeof PayStatementDetailsSchema.infer

export const PayStatementSummarySchema = type({
  'autoPay?': type('boolean').describe('.<br />'),
  'beginDate?': type('string | null').describe('.<br />'),
  'checkDate?': type('string | null').describe('.<br />'),
  'checkNumber?': type('number.integer').describe('.<br />'),
  'directDepositAmount?': type('number | null').describe('.<br />'),
  'endDate?': type('string | null').describe('.<br />'),
  'grossPay?': type('number | null').describe('.<br />'),
  'hours?': type('number | null').describe('.<br />'),
  'netCheck?': type('number | null').describe('.<br />'),
  'netPay?': type('number | null').describe('.<br />'),
  'overtimeDollars?': type('number | null').describe('.<br />'),
  'overtimeHours?': type('number | null').describe('.<br />'),
  'process?': type('number.integer').describe('.<br />'),
  'regularDollars?': type('number | null').describe('.<br />'),
  'regularHours?': type('number | null').describe('.<br />'),
  'transactionNumber?': type('number.integer').describe('<br />'),
  'voucherNumber?': type('number.integer').describe('.<br />'),
  'workersCompCode?': type('string | null').describe('.<br />'),
  'year?': type('number.integer').describe('.<br />'),
  '+': 'reject',
}).describe('The pay statement summary model')

export type PayStatementSummary = typeof PayStatementSummarySchema.infer

export const SensitiveDataSchema = type({
  'disability?': type({
    'disability?': type('string | null').describe(
      "Description of employee's disability or accommodation.<br  />Max length: 50",
    ),
    'disabilityClassifications?': type(
      type({
        'classification?': type('string | null').describe(
          'Indicates the type of disability. This field is only allowed if hasDisability is set to 1=Yes. Values include:<br  /><br  />Auditory<br  />Cognitive, learning, and neurological<br  />Physical<br  />Speech<br  />Vision<br  />Prefer not to say<br  /><br  />Valid values can be obtained from Company Codes endpoint, codeResource = disabilityClassification',
        ),
      }).describe('The disabilty classifications model'),
    )
      .array()
      .describe("Add or update employee's disability classifications"),
    'hasDisability?': type('string | null').describe(
      'Indicates if the employee has a disability. Values include:<br  /><br  />0 = No<br  />1 = Yes<br  />2 = Prefer not to say',
    ),
    '+': 'reject',
  }).describe('Add or update disability data.'),
  'ethnicity?': type({
    'ethnicRacialIdentities?': type(
      type({
        'description?': type('string | null').describe(
          "Employee's preferred or chosen ethnicity or race.<br  />Max length: 40.",
        ),
      }).describe('The ethnic racial identity model'),
    )
      .array()
      .describe('Add or update Ethnic Racial Identity'),
    'ethnicity?': type('string | null').describe(
      "Employee's legal ethnicity or race.<br  />A = Asian<br  />B = Black<br  />H = Hispanic<br  />I = American Indian<br  />N = Native Hawaiian or Pacific Islander<br  />T = Two or More Races<br  />W = White<br  /><br  />Valid values can be obtained from Company Codes endpoint, codeResource = ethnicity",
    ),
    '+': 'reject',
  }).describe('Add or update ethnicity data.'),
  'gender?': type({
    'displayPronouns?': type('boolean | null').describe(
      "Specifies whether employee's preferred pronouns will be displayed to co-workers in Community, Directory, etc. Values include:<br  /><br  />0 = No<br  />1 = Yes",
    ),
    'genderIdentityDescription?': type('string | null').describe(
      "Employee's preferred or chosen gender identification.<br  />Max length: 40",
    ),
    'identifyAsLegalGender?': type('string | null').describe(
      "Employee's self-identification of legal gender. Numerical values include:<br  /><br  />0 = No<br  />1 = Yes<br  />2 = Prefer not to say",
    ),
    'legalGender?': type('string | null').describe(
      "Employee's legal gender. Values include:<br  /><br  />M = Male<br  />F = Female<br  /><br  />Valid values can be obtained from Company Codes endpoint, codeResource = legalGender",
    ),
    'pronouns?': type('string | null').describe(
      "Employee's preferred or chosen pronouns. Values include:<br  /><br  />He / Him / His<br  />She / Her / Hers<br  />They / Them / Theirs<br  />Prefer not to say<br  /><br  />Valid values can be obtained from Company Codes endpoint, codeResource = preferredPronouns",
    ),
    'sexualOrientation?': type('string | null').describe(
      "Employee's self-identification of sexual orientation. Values may include values below. Additionally, any custom value may be provided.<br  /><br  />Asexual<br  />Gay / Lesbian<br  />Heterosexual / Straight<br  />Pansexual<br  />Queer<br  />Bisexual<br  />Prefer not to say",
    ),
    '+': 'reject',
  }).describe('Add or update gender data.'),
  'veteran?': type({
    'isVeteran?': type('string | null').describe(
      'Indicates if the employee is a veteran.  Values include:<br  /><br  />0 = No<br  />1 = Yes<br  />2 = Prefer not to say',
    ),
    'veteran?': type('string | null').describe("Employee's Veteran Notes<br  />Max length: 50"),
    '+': 'reject',
  }).describe('Add or update veteran data.'),
  '+': 'reject',
}).describe('The sensitive data model')

export type SensitiveData = typeof SensitiveDataSchema.infer

export const StagedEmployeeSchema = type({
  'additionalDirectDeposit?': type(
    type(
      type({
        'accountNumber?': type('string | null').describe(
          'Account number, entered without special characters and spaces. <br  />Max length: 17<br />',
        ),
        'accountType?': type('string | null').describe(
          'Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br   />Max length: 1<br />',
        ),
        'amount?': type('number | null').describe(
          'Amount value to be deposited to the account.<br  />Decimal (12,2)<br />',
        ),
        'amountType?': type('string | null').describe(
          'Amount type to indicate the context of the amount. Common values are *F* (FLAT), *F-* (Net Minus), *P* (Percent). <br  /> Max length: 5<br />',
        ),
        'isSkipPreNote?': type('boolean | null').describe(
          'Indicates if account will not pre-note.<br />',
        ),
        'preNoteDate?': type('string | null').describe(
          'Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.<br />',
        ),
        'routingNumber?': type('string | null').describe(
          'ABA Transit Routing Number, entered without dashes or spaces. <br  />Max length: 9<br />',
        ),
        '+': 'reject',
      }).describe('The additional direct deposit model'),
    ).array(),
  )
    .and(type('unknown[] <= 4'))
    .describe(
      'Add up to 19 direct deposit accounts in addition to the main direct deposit account. IMPORTANT: A direct deposit update will remove ALL existing main and additional direct deposit information in WebPay and replace with information provided on the request. GET API will not return direct deposit data.',
    ),
  'benefitSetup?': type(
    type(
      type({
        'benefitClass?': type('string | null').describe(
          'Benefit Class code. Values are configured in Web Pay Company > Setup > Benefits > Classes.<br  />Max length: 30',
        ),
        'benefitClassEffectiveDate?': type('string | null').describe(
          'Date when Benefit Class takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
        ),
        'benefitSalary?': type('number | null').describe(
          'Salary used to configure benefits.<br  />Decimal(12,2)',
        ),
        'benefitSalaryEffectiveDate?': type('string | null').describe(
          'Date when Benefit Salary takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
        ),
        'doNotApplyAdministrativePeriod?': type('boolean | null').describe(
          'Applicable only for ACA Enhanced clients and Benefit Classes with ACA Employment Type of Full Time.',
        ),
        'isMeasureAcaEligibility?': type('boolean | null').describe(
          'Only valid for ACA Enhanced clients and Benefit Classes that are ACA Employment Type of Full Time.',
        ),
        '+': 'reject',
      }).describe('The benefit setup model'),
    ).array(),
  )
    .and(type('unknown[] <= 1'))
    .describe(
      'Add setup values used for employee benefits integration, insurance plan settings, and ACA reporting.',
    ),
  'birthDate?': type('string | null').describe(
    'Employee birthdate. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
  ),
  'customBooleanFields?': type(
    type(
      type({
        category: type("'PayrollAndHR'").describe(
          "The custom field category.  Acceptable value is 'PayrollAndHR'.",
        ),
        label: type('string | null').describe(
          'The custom field label whose value is to be added/updated. Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
        ),
        value: type('boolean | null').describe('The custom boolean field value.'),
        '+': 'reject',
      }).describe(''),
    ).array(),
  )
    .and(type('unknown[] <= 8'))
    .describe('Up to 8 custom fields of boolean (checkbox) type value.'),
  'customDateFields?': type(
    type(
      type({
        category: type("'PayrollAndHR'").describe(
          "The custom field category.  Acceptable value is 'PayrollAndHR'.",
        ),
        label: type('string | null').describe(
          'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
        ),
        value: type('string | null').describe(
          'The custom date field value.  Common formats include MM-DD-CCYY, CCYY-MM-DD.',
        ),
        '+': 'reject',
      }).describe(''),
    ).array(),
  )
    .and(type('unknown[] <= 8'))
    .describe('Up to 8 custom fields of the date type value.'),
  'customDropDownFields?': type(
    type(
      type({
        category: type("'PayrollAndHR'").describe(
          "The custom field category.  Acceptable value is 'PayrollAndHR'.",
        ),
        label: type('string | null').describe(
          'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
        ),
        value: type('string | null').describe(
          'The custom dropdown field value.  Values are configured in Web Pay Company > Setup > List Values > Lookup Values > Custom Fields: PayrollAndHR.  Max length: 10.',
        ),
        '+': 'reject',
      }).describe(''),
    ).array(),
  )
    .and(type('unknown[] <= 8'))
    .describe('Up to 8 custom fields of the dropdown type value.'),
  'customNumberFields?': type(
    type(
      type({
        category: type("'PayrollAndHR'").describe(
          "The custom field category.  Acceptable value is 'PayrollAndHR'.",
        ),
        label: type('string | null').describe(
          'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
        ),
        value: type('number | null').describe('The custom number field value.  Decimal (18,6).'),
        '+': 'reject',
      }).describe(''),
    ).array(),
  )
    .and(type('unknown[] <= 8'))
    .describe('Up to 8 custom fields of numeric type value.'),
  'customTextFields?': type(
    type(
      type({
        category: type("'PayrollAndHR'").describe(
          "The custom field category.  Acceptable value is 'PayrollAndHR'.",
        ),
        label: type('string | null').describe(
          'The custom field label whose value is to be added/updated.  Must match to the label defined in Web Pay Custom Fields setup.  Max length: 255.',
        ),
        value: type('string | null').describe('The custom text field value.  Max length: 255.'),
        '+': 'reject',
      }).describe(''),
    ).array(),
  )
    .and(type('unknown[] <= 8'))
    .describe('Up to 8 custom fields of text type value.'),
  'departmentPosition?': type(
    type(
      type({
        'changeReason?': type('string | null').describe(
          'Employee department/position change reason. Must match Company setup. <br  />Max length: 15',
        ),
        'clockBadgeNumber?': type('string | null').describe(
          'Employee clock badge number. Defaults to employeeId. <br  />Max length: 10',
        ),
        'costCenter1?': type('string | null').describe(
          'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
        ),
        'costCenter2?': type('string | null').describe(
          'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
        ),
        'costCenter3?': type('string | null').describe(
          'Employer defined location, like *branch, division, department*, etc. Must match Company setup. <br  />Max length: 10',
        ),
        'effectiveDate?': type('string | null').describe(
          'The date the position takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
        ),
        'employeeType?': type('string | null').describe(
          'Employee current employment type. Common values *RFT (Regular Full Time), RPT (Regular Part Time), SNL (Seasonal), TFT (Temporary Full Time), TPT (Temporary Part Time)*. <br  />Max length: 10',
        ),
        'equalEmploymentOpportunityClass?': type('string | null').describe(
          'Values are configured in Company > Setup > HR > EEO Classes.<br  /> Max length: 10',
        ),
        'isMinimumWageExempt?': type('boolean | null').describe(
          'Indicates if employee is exempt from minimum wage.',
        ),
        'isOvertimeExempt?': type('boolean | null').describe(
          'Indicates if employee is exempt from overtime.',
        ),
        'isSupervisorReviewer?': type('boolean | null').describe(
          'Indicates if employee is a supervisor or reviewer.',
        ),
        'isUnionDuesCollected?': type('boolean | null').describe(
          'Indicates if union dues are collected.',
        ),
        'isUnionInitiationCollected?': type('boolean | null').describe(
          'Indicates if initiations fees are collected.',
        ),
        'jobTitle?': type('string | null').describe(
          'Employee current job title. <br  />Max length: 50',
        ),
        'payGroup?': type('string | null').describe(
          'Employee pay group. Must match Company setup. <br  /> Max length: 20',
        ),
        'positionCode?': type('string | null').describe(
          'Employee position code. Must match Company setup.<br  />Max length: 20',
        ),
        'shift?': type('string | null').describe('Employee work shift.<br  />Max length: 255'),
        'supervisorCompanyNumber?': type('string | null').describe(
          "Supervisor's company number. Defaults to employee company number.<br  />Max length: 9",
        ),
        'supervisorEmployeeId?': type('string | null').describe(
          'EmployeeId of the supervisor. <br  />Max length: 10',
        ),
        'tipped?': type('string | null').describe('Indicates if employee receives tips.'),
        'unionAffiliationDate?': type('string | null').describe(
          'Employee union affiliation effective date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
        ),
        'unionCode?': type('string | null').describe(
          'Employee union code. Must match Company setup. <br  />Max length: 10',
        ),
        'unionPosition?': type('string | null').describe(
          'Employee union position. Must match Company setup. <br  />Max length: 30',
        ),
        'workersCompensation?': type('string | null').describe(
          'Employee worker compensation code. Must match Company setup.<br  /> Max length: 10',
        ),
        '+': 'reject',
      }).describe('The Department Position model'),
    ).array(),
  )
    .and(type('unknown[] <= 1'))
    .describe(
      'Add home department cost center, position, supervisor, reviewer, employment type, EEO class, pay settings, and union information.',
    ),
  'disabilityDescription?': type('string | null').describe(
    'Indicates if employee has disability status.',
  ),
  'employeeId?': type('string | null').describe(
    'Leave blank to have Web Pay automatically assign the next available employee ID.<br  /> Max length: 10',
  ),
  'ethnicity?': type('string | null').describe('Employee ethnicity.<br  /> Max length: 10'),
  'federalTax?': type(
    type(
      type({
        'amount?': type('number | null').describe('Tax amount. <br  />Decimal (12,2)'),
        'deductionsAmount?': type('number').describe(
          'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
        ),
        'dependentsAmount?': type('number').describe(
          'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
        ),
        'exemptions?': type('number | null').describe(
          'Federal tax exemptions value. <br  />Decimal (12,2)',
        ),
        'filingStatus?': type('string | null').describe(
          'Employee federal filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
        ),
        'higherRate?': type('boolean').describe(
          'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
        ),
        'otherIncomeAmount?': type('number').describe(
          'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
        ),
        'percentage?': type('number | null').describe('Tax percentage. <br  />Decimal (12,2)'),
        'taxCalculationCode?': type('string | null').describe(
          'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
        ),
        'w4FormYear?': type('number.integer').describe('The federal W4 form year <br  />Integer'),
        '+': 'reject',
      }).describe('The Federal Tax model'),
    ).array(),
  )
    .and(type('unknown[] <= 1'))
    .describe(
      'Add federal tax amount type (taxCalculationCode), amount or percentage, filing status, and exemptions.',
    ),
  'firstName?': type('string | null').describe('Employee first name. <br  />Max length: 40'),
  'fitwExemptReason?': type('string | null').describe(
    'Reason code for FITW exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
  ),
  'futaExemptReason?': type('string | null').describe(
    'Reason code for FUTA exemption. Common values are *501* (5019c)(3) Organization), *IC* (Independent Contractor).<br  /> Max length: 30',
  ),
  'gender?': type('string | null').describe(
    'Employee gender. Common values *M* (Male), *F* (Female). <br  />Max length: 1',
  ),
  'homeAddress?': type(
    type(
      type({
        'address1?': type('string | null').describe('1st address line.<br  /> Max length: 40'),
        'address2?': type('string | null').describe('2nd address line. <br  /> Max length: 40'),
        'city?': type('string | null').describe('City.<br  /> Max length: 40'),
        'country?': type('string | null').describe('Country.<br  /> Max length: 30'),
        'county?': type('string | null').describe('County.<br  /> Max length: 30'),
        'emailAddress?': type('string | null').describe('Email. <br  />Max length: 50'),
        'mobilePhone?': type('string | null').describe(
          'Mobile phone number.<br  /> Max length: 12',
        ),
        'phone?': type('string | null').describe('Phone number.<br  /> Max length: 12'),
        'postalCode?': type('string | null').describe('Postal code.<br  /> Max length: 10'),
        'state?': type('string | null').describe('State or province.<br  /> Max length: 2'),
        '+': 'reject',
      }).describe('The address model'),
    ).array(),
  )
    .and(type('unknown[] <= 1'))
    .describe("Add employee's home address, personal phone numbers, and personal email."),
  'isEmployee943?': type('boolean | null').describe(
    'Indicates if employee in agriculture or farming.',
  ),
  'isSmoker?': type('boolean | null').describe('Indicates if employee is a smoker.'),
  'lastName?': type('string | null').describe('Employee last name. <br  />Max length: 40'),
  'localTax?': type(
    type(
      type({
        'exemptions?': type('number | null').describe(
          'Local tax exemptions value.<br  />Decimal (12,2)',
        ),
        'exemptions2?': type('number | null').describe(
          'Local tax exemptions 2 value.<br  />Decimal (12,2)',
        ),
        'filingStatus?': type('string | null').describe(
          'Employee local tax filing status. Must match specific local tax setup. <br  /> Max length: 50',
        ),
        'residentPSD?': type('string | null').describe(
          'Resident PSD (political subdivision code) applicable in PA. Must match Company setup.<br  /> Max length: 9',
        ),
        'taxCode?': type('string | null').describe('Local tax code.<br  />Max length: 50'),
        'workPSD?': type('string | null').describe(
          'Work location PSD. Must match Company setup. <br  /> Max length: 9',
        ),
        '+': 'reject',
      }).describe('The Local Tax model'),
    ).array(),
  )
    .and(type('unknown[] <= 5'))
    .describe('Add local tax code, filing status, and exemptions including PA-PSD taxes.'),
  'mainDirectDeposit?': type(
    type(
      type({
        'accountNumber?': type('string | null').describe(
          'Account number, entered without special characters and spaces. <br  />Max length: 17',
        ),
        'accountType?': type('string | null').describe(
          'Account type. Valid values are *C* (Checking), *S* (Saving), *P* (Pay Card). <br   />Max length: 1',
        ),
        'isSkipPreNote?': type('boolean | null').describe(
          'Indicates if account will not pre-note.',
        ),
        'preNoteDate?': type('string | null').describe(
          'Date to end the pre-note of the account. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
        ),
        'routingNumber?': type('string | null').describe(
          'ABA Transit Routing Number, entered without dashes or spaces. <br  />Max length: 9',
        ),
        '+': 'reject',
      }).describe('The Main Direct Deposit model'),
    ).array(),
  )
    .and(type('unknown[] <= 1'))
    .describe(
      'Add the main direct deposit account. After deposits are made to any additional direct deposit accounts, the remaining net check is deposited in the main direct deposit account. IMPORTANT: A direct deposit update will remove ALL existing main and additional direct deposit information in WebPay and replace with what is provided on the request. GET API will not return direct deposit data.',
    ),
  'maritalStatus?': type('string | null').describe(
    'Employee marital status. Common values *D (Divorced), M (Married), S (Single), W (Widowed)*. <br  />Max length: 10',
  ),
  'medExemptReason?': type('string | null').describe(
    'Reason code for Medicare exemption. Common values are *501* (5019c)(3) Organization), *IC* (Independent Contractor).<br  /> Max length: 30',
  ),
  'middleName?': type('string | null').describe('Employee middle name.<br  /> Max length: 20'),
  'nonPrimaryStateTax?': type(
    type(
      type({
        'amount?': type('number | null').describe('State tax code.<br  /> Max length: 50'),
        'deductionsAmount?': type('number').describe(
          'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
        ),
        'dependentsAmount?': type('number').describe(
          'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
        ),
        'exemptions?': type('number | null').describe(
          'State tax exemptions value.<br  />Decimal (12,2)',
        ),
        'exemptions2?': type('number | null').describe(
          'State tax exemptions 2 value.<br  />Decimal (12,2)',
        ),
        'filingStatus?': type('string | null').describe(
          'Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
        ),
        'higherRate?': type('boolean').describe(
          'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
        ),
        'otherIncomeAmount?': type('number').describe(
          'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
        ),
        'percentage?': type('number | null').describe(
          'State Tax percentage. <br  />Decimal (12,2)',
        ),
        'reciprocityCode?': type('string | null').describe(
          'Non-primary state tax reciprocity code.<br  /> Max length: 50',
        ),
        'specialCheckCalc?': type('string | null').describe(
          'Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br  />Max length: 10',
        ),
        'taxCalculationCode?': type('string | null').describe(
          'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
        ),
        'taxCode?': type('string | null').describe('State tax code.<br  /> Max length: 50'),
        'w4FormYear?': type('number.integer').describe('The state W4 form year <br  />Integer'),
        '+': 'reject',
      }).describe('The Non-Primary State Tax model'),
    ).array(),
  )
    .and(type('unknown[] <= 1'))
    .describe(
      'Add non-primary state tax code, amount type (taxCalculationCode), amount or percentage, filing status, exemptions, supplemental check (specialCheckCalc), and reciprocity code information.',
    ),
  'preferredName?': type('string | null').describe(
    'Employee preferred display name.<br  /> Max length: 20',
  ),
  'primaryPayRate?': type(
    type(
      type({
        'baseRate?': type('number | null').describe(
          'Employee base rate, used for Hourly employees. <br  />Decimal (12,2)',
        ),
        'changeReason?': type('string | null').describe(
          'Pay rate change reason.<br  /> Max length: 30',
        ),
        'defaultHours?': type('number | null').describe(
          'Employee default hours consistently worked. If autoPayType is set to D, employee will be paid hourly base rate for the defaultHours. <br  />Decimal (12,2)',
        ),
        'effectiveDate?': type('string | null').describe(
          "The date the employee's pay rate takes effect. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.",
        ),
        'isAutoPay?': type('boolean | null').describe(
          'If set to *True*, employee will be paid automatically using deafultHours.',
        ),
        'payFrequency?': type('string | null').describe(
          'Employee current pay frequency. Common values are *A (Annual), B (Bi-Weekly), D (Daily), M (Monthly), S (Semi-Monthly), Q (Quarterly), W (Weekly)*. <br  />Max length: 5',
        ),
        'payGrade?': type('string | null').describe(
          'Employee pay grade. Must match Company setup. <br  /> Max length: 10',
        ),
        'payType?': type('string | null').describe(
          'Employee pay type (rate code). Valid values are *Hourly* or *Salary*. <br  />Max length: 10',
        ),
        'ratePer?': type('string | null').describe(
          'Employee base rate frequency used with payType Hourly. Common values are *Hour, Week*. Default is Hour. <br  />Max length: 10',
        ),
        'salary?': type('number | null').describe(
          'Employee gross salary per pay period used with payType Salary.<br  />Decimal (12,6)',
        ),
        '+': 'reject',
      }).describe('The Primary Pay Rate model'),
    ).array(),
  )
    .and(type('unknown[] <= 1'))
    .describe('Add hourly or salary pay rate, effective date, and pay frequency.'),
  'primaryStateTax?': type(
    type(
      type({
        'amount?': type('number | null').describe('State tax code.<br  /> Max length: 50'),
        'deductionsAmount?': type('number').describe(
          'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
        ),
        'dependentsAmount?': type('number').describe(
          'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
        ),
        'exemptions?': type('number | null').describe(
          'State tax exemptions value.<br  />Decimal (12,2)',
        ),
        'exemptions2?': type('number | null').describe(
          'State tax exemptions 2 value.<br  />Decimal (12,2)',
        ),
        'filingStatus?': type('string | null').describe(
          'Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
        ),
        'higherRate?': type('boolean').describe(
          'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
        ),
        'otherIncomeAmount?': type('number').describe(
          'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
        ),
        'percentage?': type('number | null').describe(
          'State Tax percentage. <br  />Decimal (12,2)',
        ),
        'specialCheckCalc?': type('string | null').describe(
          'Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br  />Max length: 10',
        ),
        'taxCalculationCode?': type('string | null').describe(
          'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
        ),
        'taxCode?': type('string | null').describe('State tax code.<br  /> Max length: 50'),
        'w4FormYear?': type('number.integer').describe('The state W4 form year <br  />Integer'),
        '+': 'reject',
      }).describe('The State Tax model'),
    ).array(),
  )
    .and(type('unknown[] <= 1'))
    .describe(
      'Add primary state tax code, amount type (taxCalculationCode), amount or percentage, filing status, exemptions, and supplemental check (specialCheckCalc) information. Only one primary state is allowed.',
    ),
  'priorLastName?': type('string | null').describe(
    'Prior last name if applicable.<br  />Max length: 40',
  ),
  'salutation?': type('string | null').describe(
    'Employee preferred salutation. <br  />Max length: 10',
  ),
  'sitwExemptReason?': type('string | null').describe(
    'Reason code for SITW exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
  ),
  'ssExemptReason?': type('string | null').describe(
    'Reason code for Social Security exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
  ),
  'ssn?': type('string | null').describe(
    'Employee social security number. Leave it blank if valid social security number not available. <br  />Max length: 11',
  ),
  'status?': type(
    type(
      type({
        'adjustedSeniorityDate?': type('string | null').describe(
          'Adjusted seniority date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
        ),
        'changeReason?': type('string | null').describe(
          'Employee status change reason. Must match Company setup.<br  /> Max length: 15',
        ),
        'effectiveDate?': type('string | null').describe(
          'Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
        ),
        'employeeStatus?': type('string | null').describe(
          'Employee current work status. Common values are *A* (Active), *L* (Leave of Absence), *T* (Terminated). <br  />Max length: 20',
        ),
        'hireDate?': type('string | null').describe(
          'Employee hired date. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
        ),
        'isEligibleForRehire?': type('boolean | null').describe(
          'Indicates if employee eligible for rehire.',
        ),
        '+': 'reject',
      }).describe('The employee status model'),
    ).array(),
  )
    .and(type('unknown[] <= 1'))
    .describe(
      'Add employee status, change reason, effective date, and adjusted seniority date. Note that companies that are still in Implementation cannot hire future employees.',
    ),
  'suffix?': type('string | null').describe(
    'Employee name suffix. Common values are *Jr, Sr, II*.<br  />Max length: 30',
  ),
  'suiExemptReason?': type('string | null').describe(
    'Reason code for SUI exemption. Common values are *SE* (Statutory employee), *CR* (clergy/Religious). <br  /> Max length: 30',
  ),
  'suiState?': type('string | null').describe(
    'Employee SUI (State Unemployment Insurance) state. <br  />Max length: 2',
  ),
  'taxDistributionCode1099R?': type('string | null').describe(
    'Employee 1099R distribution code. Common values are *7* (Normal Distribution), *F* (Charitable Gift Annuity). <br  />Max length: 1',
  ),
  'taxForm?': type('string | null').describe(
    'Employee tax form for reporting income. Valid values are *W2, 1099M, 1099R*. Default is W2. <br  />Max length: 15',
  ),
  'veteranDescription?': type('string | null').describe('Indicates if employee is a veteran.'),
  'webTime?': type({
    'badgeNumber?': type('string | null').describe(
      'Badge number usually issued for time and attendance system use. <br  />Max length: 50',
    ),
    'chargeRate?': type('number | null').describe(
      'Rate to be charged to third party for time worked by the employee. It is most commonly referenced in the Cost Center Charge, Cost Center Charge vs. Cost Reports, and the Customer Invoice time and attendance reports. <br  />Decimal (12,2)',
    ),
    'isTimeLaborEnabled?': type('boolean | null').describe(
      'If set to true, changes to employee data will be reflected in Web Time.',
    ),
    '+': 'reject',
  }).describe(
    'Add Web Time badge number and charge rate and synchronize Web Pay and Web Time employee data.',
  ),
  'workAddress?': type(
    type(
      type({
        'address1?': type('string | null').describe('1st address line.<br  /> Max length: 40'),
        'address2?': type('string | null').describe('2nd address line. <br  /> Max length: 40'),
        'city?': type('string | null').describe('City.<br  /> Max length: 40'),
        'country?': type('string | null').describe('Country.<br  /> Max length: 30'),
        'county?': type('string | null').describe('County.<br  /> Max length: 30'),
        'emailAddress?': type('string | null').describe('Email. <br  />Max length: 50'),
        'mobilePhone?': type('string | null').describe(
          'Mobile phone number.<br  /> Max length: 12',
        ),
        'pager?': type('string | null').describe('Employee pager number.<br  /> Max length: 20'),
        'phone?': type('string | null').describe('Phone number.<br  /> Max length: 12'),
        'phoneExtension?': type('string | null').describe(
          'Phone number extension.<br  /> Max length: 10',
        ),
        'postalCode?': type('string | null').describe('Postal code.<br  /> Max length: 10'),
        'state?': type('string | null').describe('State or province.<br  /> Max length: 2'),
        '+': 'reject',
      }).describe('The address model'),
    ).array(),
  )
    .and(type('unknown[] <= 1'))
    .describe(
      "Add employee's work address, phone numbers, and email. Work Location drop down field is not included.",
    ),
  'workEligibility?': type(
    type(
      type({
        'alienOrAdmissionDocumentNumber?': type('string | null').describe(
          "Employee USCIS or Admission Number. <br  /> Must be 7-10 characters and may begin with an 'A'",
        ),
        'attestedDate?': type('string | null').describe(
          'The date the I-9 Verification form was attested by Employer or Authorized representative. Common formats are *MM-DD-CCYY, CCYY-MM-DD*.',
        ),
        'countryOfIssuance?': type('string | null').describe(
          'If Foreign Passport number is provided, provide its country of issuance. Must match Paylocity setup.<br  /> Max length: 30',
        ),
        'foreignPassportNumber?': type('string | null').describe(
          'Foreign Passport Number.<br  /> Max length: 50',
        ),
        'i94AdmissionNumber?': type('string | null').describe(
          'Form I-94 admission number.<br  /> Must be 11 numeric characters',
        ),
        'i9DateVerified?': type('string | null').describe(
          'Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
        ),
        'i9Notes?': type('string | null').describe(
          "Notes regarding employee's i9.<br  /> Max length: 4000",
        ),
        'isI9Verified?': type('boolean | null').describe('Indicates if employee I9 is verified.'),
        'isSsnVerified?': type('boolean | null').describe('Indicates if employee SSN is verified.'),
        'ssnDateVerified?': type('string | null').describe(
          'The date of employer verification of employee SSN. Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
        ),
        'ssnNotes?': type('string | null').describe(
          "Notes regarding employee's SSN.<br  /> Max length: 4000",
        ),
        'visaType?': type('string | null').describe(
          'Employee Visa type. Must match one of the system coded values.<br  /> Max length: 100',
        ),
        'workAuthorization?': type('string | null').describe(
          'Employee work authorization. Must match one of the system coded values.<br  /> Max length: 100',
        ),
        'workUntil?': type('string | null').describe(
          'End date of employee work eligibility.  Common formats include *MM-DD-CCYY*, *CCYY-MM-DD*.',
        ),
        '+': 'reject',
      }).describe('The Work Eligibility model'),
    ).array(),
  )
    .and(type('unknown[] <= 1'))
    .describe('Add I-9 work authorization information.'),
  '+': 'reject',
}).describe('The staged employee model')

export type StagedEmployee = typeof StagedEmployeeSchema.infer

export const StateTaxSchema = type({
  'amount?': type('number | null').describe('State tax code.<br  /> Max length: 50'),
  'deductionsAmount?': type('number').describe(
    'Box 4(b) on form W4 (year 2020 or later): Deductions amount. <br  />Decimal (12,2)',
  ),
  'dependentsAmount?': type('number').describe(
    'Box 3 on form W4 (year 2020 or later): Total dependents amount. <br  />Decimal (12,2)',
  ),
  'exemptions?': type('number | null').describe('State tax exemptions value.<br  />Decimal (12,2)'),
  'exemptions2?': type('number | null').describe(
    'State tax exemptions 2 value.<br  />Decimal (12,2)',
  ),
  'filingStatus?': type('string | null').describe(
    'Employee state tax filing status. Common values are *S* (Single), *M* (Married).<br  />Max length: 50',
  ),
  'higherRate?': type('boolean').describe(
    'Box 2(c) on form W4 (year 2020 or later): Multiple Jobs or Spouse Works. <br  />Boolean',
  ),
  'otherIncomeAmount?': type('number').describe(
    'Box 4(a) on form W4 (year 2020 or later): Other income amount. <br  />Decimal (12,2)',
  ),
  'percentage?': type('number | null').describe('State Tax percentage. <br  />Decimal (12,2)'),
  'specialCheckCalc?': type('string | null').describe(
    'Supplemental check calculation code. Common values are *Blocked* (Taxes blocked on Supplemental checks), *Supp* (Use supplemental Tax Rate-Code). <br  />Max length: 10',
  ),
  'taxCalculationCode?': type('string | null').describe(
    'Tax calculation code. Common values are *F* (Flat), *P* (Percentage), *FDFP* (Flat Dollar Amount plus Fixed Percentage). <br  />Max length: 10',
  ),
  'taxCode?': type('string | null').describe('State tax code.<br  /> Max length: 50'),
  'w4FormYear?': type('number.integer').describe('The state W4 form year <br  />Integer'),
  '+': 'reject',
}).describe('The State Tax model')

export type StateTax = typeof StateTaxSchema.infer

export const TrackingNumberResponseSchema = type({
  'trackingNumber?': type('string').describe('The unique tracking number'),
}).describe('The Tracking Number Response model')

export type TrackingNumberResponse = typeof TrackingNumberResponseSchema.infer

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
  param: { '~standard': type({ companyId: 'string', codeResource: 'string' })['~standard'] },
  response: { '~standard': type(CompanyCodesSchema).array()['~standard'] },
})

export const getV2CompaniesCompanyIdCustomfieldsCategoryHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string', category: 'string' })['~standard'] },
  response: { '~standard': type(CustomFieldDefinitionSchema).array()['~standard'] },
})

export const postV2CompaniesCompanyIdEmployeesHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string' })['~standard'] },
  json: { '~standard': EmployeeSchema['~standard'] },
  response: { '~standard': EmployeeIdResponseSchema['~standard'] },
})

export const getV2CompaniesCompanyIdEmployeesIndexHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pagesize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pagenumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'includetotalcount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(EmployeeInfoSchema).array()['~standard'] },
})

export const getV2CompaniesCompanyIdEmployeesEmployeeIdHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string', employeeId: 'string' })['~standard'] },
  response: { '~standard': EmployeeSchema['~standard'] },
})

export const patchV2CompaniesCompanyIdEmployeesEmployeeIdHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string', employeeId: 'string' })['~standard'] },
  json: { '~standard': EmployeeSchema['~standard'] },
})

export const putV2CompaniesCompanyIdEmployeesEmployeeIdAdditionalRatesHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string', employeeId: 'string' })['~standard'] },
  json: { '~standard': AdditionalRateSchema['~standard'] },
})

export const putV2CompaniesCompanyIdEmployeesEmployeeIdBenefitSetupHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string', employeeId: 'string' })['~standard'] },
  json: { '~standard': BenefitSetupSchema['~standard'] },
})

export const getV2CompaniesCompanyIdEmployeesEmployeeIdDirectDepositHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string', employeeId: 'string' })['~standard'] },
  response: { '~standard': type(DirectDepositSchema).array()['~standard'] },
})

export const getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string', employeeId: 'string' })['~standard'] },
  response: { '~standard': type(EarningSchema).array()['~standard'] },
})

export const putV2CompaniesCompanyIdEmployeesEmployeeIdEarningsHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string', employeeId: 'string' })['~standard'] },
  json: { '~standard': EarningSchema['~standard'] },
})

export const getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeHandler = defineHandler({
  param: {
    '~standard': type({ companyId: 'string', employeeId: 'string', earningCode: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type(EarningSchema).array()['~standard'] },
})

export const getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeStartDateHandler =
  defineHandler({
    param: {
      '~standard': type({
        companyId: 'string',
        employeeId: 'string',
        earningCode: 'string',
        startDate: 'string',
      })['~standard'],
    },
    response: { '~standard': EarningSchema['~standard'] },
  })

export const deleteV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeStartDateHandler =
  defineHandler({
    param: {
      '~standard': type({
        companyId: 'string',
        employeeId: 'string',
        earningCode: 'string',
        startDate: 'string',
      })['~standard'],
    },
  })

export const putV2CompaniesCompanyIdEmployeesEmployeeIdEmergencyContactsHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string', employeeId: 'string' })['~standard'] },
  json: { '~standard': EmergencyContactSchema['~standard'] },
})

export const getV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string', employeeId: 'string' })['~standard'] },
  response: { '~standard': type(LocalTaxSchema).array()['~standard'] },
})

export const postV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string', employeeId: 'string' })['~standard'] },
  json: { '~standard': LocalTaxSchema['~standard'] },
})

export const getV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesTaxCodeHandler = defineHandler({
  param: {
    '~standard': type({ companyId: 'string', employeeId: 'string', taxCode: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type(LocalTaxSchema).array()['~standard'] },
})

export const deleteV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesTaxCodeHandler = defineHandler({
  param: {
    '~standard': type({ companyId: 'string', employeeId: 'string', taxCode: 'string' })[
      '~standard'
    ],
  },
})

export const putV2CompaniesCompanyIdEmployeesEmployeeIdNonprimaryStateTaxHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string', employeeId: 'string' })['~standard'] },
  json: { '~standard': NonPrimaryStateTaxSchema['~standard'] },
})

export const getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearHandler =
  defineHandler({
    param: {
      '~standard': type({ companyId: 'string', employeeId: 'string', year: 'string' })['~standard'],
    },
    query: {
      '~standard': type({
        'pagesize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagenumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'includetotalcount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'codegroup?': 'string',
      })['~standard'],
    },
    response: { '~standard': type(PayStatementDetailsSchema).array()['~standard'] },
  })

export const getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearCheckDateHandler =
  defineHandler({
    param: {
      '~standard': type({
        companyId: 'string',
        employeeId: 'string',
        year: 'string',
        checkDate: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'pagesize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagenumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'includetotalcount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'codegroup?': 'string',
      })['~standard'],
    },
    response: { '~standard': type(PayStatementDetailsSchema).array()['~standard'] },
  })

export const getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearHandler =
  defineHandler({
    param: {
      '~standard': type({ companyId: 'string', employeeId: 'string', year: 'string' })['~standard'],
    },
    query: {
      '~standard': type({
        'pagesize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagenumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'includetotalcount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'codegroup?': 'string',
      })['~standard'],
    },
    response: { '~standard': type(PayStatementSummarySchema).array()['~standard'] },
  })

export const getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearCheckDateHandler =
  defineHandler({
    param: {
      '~standard': type({
        companyId: 'string',
        employeeId: 'string',
        year: 'string',
        checkDate: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'pagesize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagenumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'includetotalcount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'codegroup?': 'string',
      })['~standard'],
    },
    response: { '~standard': type(PayStatementSummarySchema).array()['~standard'] },
  })

export const putV2CompaniesCompanyIdEmployeesEmployeeIdPrimaryStateTaxHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string', employeeId: 'string' })['~standard'] },
  json: { '~standard': StateTaxSchema['~standard'] },
})

export const getV2CompaniesCompanyIdEmployeesEmployeeIdSensitivedataHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string', employeeId: 'string' })['~standard'] },
  response: { '~standard': type(SensitiveDataSchema).array()['~standard'] },
})

export const putV2CompaniesCompanyIdEmployeesEmployeeIdSensitivedataHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string', employeeId: 'string' })['~standard'] },
  json: { '~standard': SensitiveDataSchema['~standard'] },
})

export const getV2CompaniesCompanyIdOpenapiHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
})

export const postV2CredentialsSecretsHandler = defineHandler({
  json: { '~standard': AddClientSecretSchema['~standard'] },
  response: { '~standard': type(ClientCredentialsResponseSchema).array()['~standard'] },
})

export const postV2WeblinkstagingCompaniesCompanyIdEmployeesNewemployeesHandler = defineHandler({
  param: { '~standard': type({ companyId: 'string' })['~standard'] },
  json: { '~standard': StagedEmployeeSchema['~standard'] },
  response: { '~standard': type(TrackingNumberResponseSchema).array()['~standard'] },
})

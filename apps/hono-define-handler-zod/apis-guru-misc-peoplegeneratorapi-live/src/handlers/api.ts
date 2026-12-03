import { Hono } from 'hono'
import {
  getApiAddressHandler,
  getApiAddressIndexHandler,
  getApiLifestoryHandler,
  getApiLifestoryIndexHandler,
  getApiPersonHandler,
  getApiPersonIndexHandler,
  getApiPersonAgeHandler,
  getApiPersonAgeIndexHandler,
  getApiPersonBloodtypeHandler,
  getApiPersonBloodtypeIndexHandler,
  getApiPersonCreditcardnumberHandler,
  getApiPersonCreditcardnumberIndexHandler,
  getApiPersonCreditscoreHandler,
  getApiPersonCreditscoreIndexHandler,
  getApiPersonEmailHandler,
  getApiPersonEmailIndexHandler,
  getApiPersonEyecolorHandler,
  getApiPersonEyecolorIndexHandler,
  getApiPersonGenderHandler,
  getApiPersonGenderIndexHandler,
  getApiPersonGpaHandler,
  getApiPersonGpaIndexHandler,
  getApiPersonHaschildrenHandler,
  getApiPersonHaschildrenIndexHandler,
  getApiPersonHasdegreeHandler,
  getApiPersonHasdegreeIndexHandler,
  getApiPersonHeightHandler,
  getApiPersonHeightIndexHandler,
  getApiPersonIncomeHandler,
  getApiPersonIncomeIndexHandler,
  getApiPersonJobHandler,
  getApiPersonJobIndexHandler,
  getApiPersonMaritalstatusHandler,
  getApiPersonMaritalstatusIndexHandler,
  getApiPersonNameHandler,
  getApiPersonNameIndexHandler,
  getApiPersonPoliticalleaningHandler,
  getApiPersonPoliticalleaningIndexHandler,
  getApiPersonReligionHandler,
  getApiPersonReligionIndexHandler,
  getApiPersonUsernameHandler,
  getApiPersonUsernameIndexHandler,
  getApiPersonWeightHandler,
  getApiPersonWeightIndexHandler,
  getApiPersonNumberHandler,
  getApiPersonNumberIndexHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/address',
    getApiAddressHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/address/',
    getApiAddressIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/lifestory',
    getApiLifestoryHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/lifestory/',
    getApiLifestoryIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person',
    getApiPersonHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/',
    getApiPersonIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/age',
    getApiPersonAgeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/age/',
    getApiPersonAgeIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/bloodtype',
    getApiPersonBloodtypeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/bloodtype/',
    getApiPersonBloodtypeIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/creditcardnumber',
    getApiPersonCreditcardnumberHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/creditcardnumber/',
    getApiPersonCreditcardnumberIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/creditscore',
    getApiPersonCreditscoreHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/creditscore/',
    getApiPersonCreditscoreIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/email',
    getApiPersonEmailHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/email/',
    getApiPersonEmailIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/eyecolor',
    getApiPersonEyecolorHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/eyecolor/',
    getApiPersonEyecolorIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/gender',
    getApiPersonGenderHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/gender/',
    getApiPersonGenderIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/gpa',
    getApiPersonGpaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/gpa/',
    getApiPersonGpaIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/haschildren',
    getApiPersonHaschildrenHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/haschildren/',
    getApiPersonHaschildrenIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/hasdegree',
    getApiPersonHasdegreeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/hasdegree/',
    getApiPersonHasdegreeIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/height',
    getApiPersonHeightHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/height/',
    getApiPersonHeightIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/income',
    getApiPersonIncomeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/income/',
    getApiPersonIncomeIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/job',
    getApiPersonJobHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/job/',
    getApiPersonJobIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/maritalstatus',
    getApiPersonMaritalstatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/maritalstatus/',
    getApiPersonMaritalstatusIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/name',
    getApiPersonNameHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/name/',
    getApiPersonNameIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/politicalleaning',
    getApiPersonPoliticalleaningHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/politicalleaning/',
    getApiPersonPoliticalleaningIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/religion',
    getApiPersonReligionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/religion/',
    getApiPersonReligionIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/username',
    getApiPersonUsernameHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/username/',
    getApiPersonUsernameIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/weight',
    getApiPersonWeightHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/weight/',
    getApiPersonWeightIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/:number',
    getApiPersonNumberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/person/:number/',
    getApiPersonNumberIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )

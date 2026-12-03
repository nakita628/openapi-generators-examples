import { Elysia } from 'elysia'
import { UserValidationSchema } from '../../components/schemas'
import { ValidateModel } from './model'

export const validate = new Elysia()
  .model({ UserValidation: UserValidationSchema })
  .get('/validate/name/:name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ValidateModel.getValidateNameByNameParams,
    headers: ValidateModel.getValidateNameByNameHeaders,
    response: { 200: 'UserValidation' },
    detail: { tags: ['util'], operationId: 'getValidateNameByName' },
  })
  .get('/validate/uuid/:uuid', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ValidateModel.getValidateUuidByUuidParams,
    headers: ValidateModel.getValidateUuidByUuidHeaders,
    response: { 200: 'UserValidation' },
    detail: { tags: ['util'], operationId: 'getValidateUuidByUuid' },
  })

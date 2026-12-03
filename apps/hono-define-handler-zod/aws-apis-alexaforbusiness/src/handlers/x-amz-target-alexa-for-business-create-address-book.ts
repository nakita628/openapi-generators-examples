import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessCreateAddressBookHandler } from '../routes'

export const xAmzTargetAlexaForBusinessCreateAddressBookHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.CreateAddressBook',
  postXAmzTargetAlexaForBusinessCreateAddressBookHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

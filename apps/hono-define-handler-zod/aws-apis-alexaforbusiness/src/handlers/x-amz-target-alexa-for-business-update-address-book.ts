import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessUpdateAddressBookHandler } from '../routes'

export const xAmzTargetAlexaForBusinessUpdateAddressBookHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.UpdateAddressBook',
  postXAmzTargetAlexaForBusinessUpdateAddressBookHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

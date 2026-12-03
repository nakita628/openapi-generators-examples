import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessGetAddressBookHandler } from '../routes'

export const xAmzTargetAlexaForBusinessGetAddressBookHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.GetAddressBook',
  postXAmzTargetAlexaForBusinessGetAddressBookHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessDeleteAddressBookHandler } from '../routes'

export const xAmzTargetAlexaForBusinessDeleteAddressBookHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DeleteAddressBook',
  postXAmzTargetAlexaForBusinessDeleteAddressBookHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

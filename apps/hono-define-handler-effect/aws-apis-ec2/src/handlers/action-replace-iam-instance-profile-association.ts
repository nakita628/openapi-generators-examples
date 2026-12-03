import { Hono } from 'hono'
import {
  getActionReplaceIamInstanceProfileAssociationHandler,
  postActionReplaceIamInstanceProfileAssociationHandler,
} from '../routes'

export const actionReplaceIamInstanceProfileAssociationHandler = new Hono()
  .get(
    '/#Action=ReplaceIamInstanceProfileAssociation',
    getActionReplaceIamInstanceProfileAssociationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ReplaceIamInstanceProfileAssociation',
    postActionReplaceIamInstanceProfileAssociationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )

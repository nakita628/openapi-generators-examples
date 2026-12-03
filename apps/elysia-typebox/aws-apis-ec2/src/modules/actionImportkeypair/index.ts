import { Elysia, t } from 'elysia'
import {
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionImportkeypairModel } from './model'

export const actionImportkeypair = new Elysia()
  .model({
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=ImportKeyPair', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionImportkeypairModel.GET_ImportKeyPairQuery,
    headers: ActionImportkeypairModel.GET_ImportKeyPairHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Imports the public key from an RSA or ED25519 key pair that you created with a third-party tool. Compare this with <a>CreateKeyPair</a>, in which Amazon Web Services creates the key pair and gives the keys to you (Amazon Web Services keeps a copy of the public key). With ImportKeyPair, you create the key pair and give Amazon Web Services just the public key. The private key is never transferred between you and Amazon Web Services.</p> <p>For more information about key pairs, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html">Amazon EC2 key pairs</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'GET_ImportKeyPair',
    },
  })
  .post('/#Action=ImportKeyPair', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionImportkeypairModel.POST_ImportKeyPairQuery,
    headers: ActionImportkeypairModel.POST_ImportKeyPairHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Imports the public key from an RSA or ED25519 key pair that you created with a third-party tool. Compare this with <a>CreateKeyPair</a>, in which Amazon Web Services creates the key pair and gives the keys to you (Amazon Web Services keeps a copy of the public key). With ImportKeyPair, you create the key pair and give Amazon Web Services just the public key. The private key is never transferred between you and Amazon Web Services.</p> <p>For more information about key pairs, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html">Amazon EC2 key pairs</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'POST_ImportKeyPair',
    },
  })

import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetTransferServiceCreateAccessKey() {
  return ['#X-Amz-Target=TransferService.CreateAccess'] as const
}

export function getXAmzTargetTransferServiceCreateAgreementKey() {
  return ['#X-Amz-Target=TransferService.CreateAgreement'] as const
}

export function getXAmzTargetTransferServiceCreateConnectorKey() {
  return ['#X-Amz-Target=TransferService.CreateConnector'] as const
}

export function getXAmzTargetTransferServiceCreateProfileKey() {
  return ['#X-Amz-Target=TransferService.CreateProfile'] as const
}

export function getXAmzTargetTransferServiceCreateServerKey() {
  return ['#X-Amz-Target=TransferService.CreateServer'] as const
}

export function getXAmzTargetTransferServiceCreateUserKey() {
  return ['#X-Amz-Target=TransferService.CreateUser'] as const
}

export function getXAmzTargetTransferServiceCreateWorkflowKey() {
  return ['#X-Amz-Target=TransferService.CreateWorkflow'] as const
}

export function getXAmzTargetTransferServiceDeleteAccessKey() {
  return ['#X-Amz-Target=TransferService.DeleteAccess'] as const
}

export function getXAmzTargetTransferServiceDeleteAgreementKey() {
  return ['#X-Amz-Target=TransferService.DeleteAgreement'] as const
}

export function getXAmzTargetTransferServiceDeleteCertificateKey() {
  return ['#X-Amz-Target=TransferService.DeleteCertificate'] as const
}

export function getXAmzTargetTransferServiceDeleteConnectorKey() {
  return ['#X-Amz-Target=TransferService.DeleteConnector'] as const
}

export function getXAmzTargetTransferServiceDeleteHostKeyKey() {
  return ['#X-Amz-Target=TransferService.DeleteHostKey'] as const
}

export function getXAmzTargetTransferServiceDeleteProfileKey() {
  return ['#X-Amz-Target=TransferService.DeleteProfile'] as const
}

export function getXAmzTargetTransferServiceDeleteServerKey() {
  return ['#X-Amz-Target=TransferService.DeleteServer'] as const
}

export function getXAmzTargetTransferServiceDeleteSshPublicKeyKey() {
  return ['#X-Amz-Target=TransferService.DeleteSshPublicKey'] as const
}

export function getXAmzTargetTransferServiceDeleteUserKey() {
  return ['#X-Amz-Target=TransferService.DeleteUser'] as const
}

export function getXAmzTargetTransferServiceDeleteWorkflowKey() {
  return ['#X-Amz-Target=TransferService.DeleteWorkflow'] as const
}

export function getXAmzTargetTransferServiceDescribeAccessKey() {
  return ['#X-Amz-Target=TransferService.DescribeAccess'] as const
}

export function getXAmzTargetTransferServiceDescribeAgreementKey() {
  return ['#X-Amz-Target=TransferService.DescribeAgreement'] as const
}

export function getXAmzTargetTransferServiceDescribeCertificateKey() {
  return ['#X-Amz-Target=TransferService.DescribeCertificate'] as const
}

export function getXAmzTargetTransferServiceDescribeConnectorKey() {
  return ['#X-Amz-Target=TransferService.DescribeConnector'] as const
}

export function getXAmzTargetTransferServiceDescribeExecutionKey() {
  return ['#X-Amz-Target=TransferService.DescribeExecution'] as const
}

export function getXAmzTargetTransferServiceDescribeHostKeyKey() {
  return ['#X-Amz-Target=TransferService.DescribeHostKey'] as const
}

export function getXAmzTargetTransferServiceDescribeProfileKey() {
  return ['#X-Amz-Target=TransferService.DescribeProfile'] as const
}

export function getXAmzTargetTransferServiceDescribeSecurityPolicyKey() {
  return ['#X-Amz-Target=TransferService.DescribeSecurityPolicy'] as const
}

export function getXAmzTargetTransferServiceDescribeServerKey() {
  return ['#X-Amz-Target=TransferService.DescribeServer'] as const
}

export function getXAmzTargetTransferServiceDescribeUserKey() {
  return ['#X-Amz-Target=TransferService.DescribeUser'] as const
}

export function getXAmzTargetTransferServiceDescribeWorkflowKey() {
  return ['#X-Amz-Target=TransferService.DescribeWorkflow'] as const
}

export function getXAmzTargetTransferServiceImportCertificateKey() {
  return ['#X-Amz-Target=TransferService.ImportCertificate'] as const
}

export function getXAmzTargetTransferServiceImportHostKeyKey() {
  return ['#X-Amz-Target=TransferService.ImportHostKey'] as const
}

export function getXAmzTargetTransferServiceImportSshPublicKeyKey() {
  return ['#X-Amz-Target=TransferService.ImportSshPublicKey'] as const
}

export function getXAmzTargetTransferServiceListAccessesKey() {
  return ['#X-Amz-Target=TransferService.ListAccesses'] as const
}

export function getXAmzTargetTransferServiceListAgreementsKey() {
  return ['#X-Amz-Target=TransferService.ListAgreements'] as const
}

export function getXAmzTargetTransferServiceListCertificatesKey() {
  return ['#X-Amz-Target=TransferService.ListCertificates'] as const
}

export function getXAmzTargetTransferServiceListConnectorsKey() {
  return ['#X-Amz-Target=TransferService.ListConnectors'] as const
}

export function getXAmzTargetTransferServiceListExecutionsKey() {
  return ['#X-Amz-Target=TransferService.ListExecutions'] as const
}

export function getXAmzTargetTransferServiceListHostKeysKey() {
  return ['#X-Amz-Target=TransferService.ListHostKeys'] as const
}

export function getXAmzTargetTransferServiceListProfilesKey() {
  return ['#X-Amz-Target=TransferService.ListProfiles'] as const
}

export function getXAmzTargetTransferServiceListSecurityPoliciesKey() {
  return ['#X-Amz-Target=TransferService.ListSecurityPolicies'] as const
}

export function getXAmzTargetTransferServiceListServersKey() {
  return ['#X-Amz-Target=TransferService.ListServers'] as const
}

export function getXAmzTargetTransferServiceListTagsForResourceKey() {
  return ['#X-Amz-Target=TransferService.ListTagsForResource'] as const
}

export function getXAmzTargetTransferServiceListUsersKey() {
  return ['#X-Amz-Target=TransferService.ListUsers'] as const
}

export function getXAmzTargetTransferServiceListWorkflowsKey() {
  return ['#X-Amz-Target=TransferService.ListWorkflows'] as const
}

export function getXAmzTargetTransferServiceSendWorkflowStepStateKey() {
  return ['#X-Amz-Target=TransferService.SendWorkflowStepState'] as const
}

export function getXAmzTargetTransferServiceStartFileTransferKey() {
  return ['#X-Amz-Target=TransferService.StartFileTransfer'] as const
}

export function getXAmzTargetTransferServiceStartServerKey() {
  return ['#X-Amz-Target=TransferService.StartServer'] as const
}

export function getXAmzTargetTransferServiceStopServerKey() {
  return ['#X-Amz-Target=TransferService.StopServer'] as const
}

export function getXAmzTargetTransferServiceTagResourceKey() {
  return ['#X-Amz-Target=TransferService.TagResource'] as const
}

export function getXAmzTargetTransferServiceTestIdentityProviderKey() {
  return ['#X-Amz-Target=TransferService.TestIdentityProvider'] as const
}

export function getXAmzTargetTransferServiceUntagResourceKey() {
  return ['#X-Amz-Target=TransferService.UntagResource'] as const
}

export function getXAmzTargetTransferServiceUpdateAccessKey() {
  return ['#X-Amz-Target=TransferService.UpdateAccess'] as const
}

export function getXAmzTargetTransferServiceUpdateAgreementKey() {
  return ['#X-Amz-Target=TransferService.UpdateAgreement'] as const
}

export function getXAmzTargetTransferServiceUpdateCertificateKey() {
  return ['#X-Amz-Target=TransferService.UpdateCertificate'] as const
}

export function getXAmzTargetTransferServiceUpdateConnectorKey() {
  return ['#X-Amz-Target=TransferService.UpdateConnector'] as const
}

export function getXAmzTargetTransferServiceUpdateHostKeyKey() {
  return ['#X-Amz-Target=TransferService.UpdateHostKey'] as const
}

export function getXAmzTargetTransferServiceUpdateProfileKey() {
  return ['#X-Amz-Target=TransferService.UpdateProfile'] as const
}

export function getXAmzTargetTransferServiceUpdateServerKey() {
  return ['#X-Amz-Target=TransferService.UpdateServer'] as const
}

export function getXAmzTargetTransferServiceUpdateUserKey() {
  return ['#X-Amz-Target=TransferService.UpdateUser'] as const
}

export function getPostXAmzTargetTransferServiceCreateAccessKey() {
  return [
    '#X-Amz-Target=TransferService.CreateAccess',
    '/#X-Amz-Target=TransferService.CreateAccess',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceCreateAccess<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateAccess']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateAccess']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.CreateAccess']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.CreateAccess']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceCreateAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateAccess']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TransferService.CreateAccess']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.CreateAccess']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.CreateAccess']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.CreateAccess']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.CreateAccess'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceCreateAgreementKey() {
  return [
    '#X-Amz-Target=TransferService.CreateAgreement',
    '/#X-Amz-Target=TransferService.CreateAgreement',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceCreateAgreement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateAgreement']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateAgreement']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.CreateAgreement']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.CreateAgreement']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceCreateAgreementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateAgreement']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.CreateAgreement']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.CreateAgreement']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.CreateAgreement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.CreateAgreement']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.CreateAgreement'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceCreateConnectorKey() {
  return [
    '#X-Amz-Target=TransferService.CreateConnector',
    '/#X-Amz-Target=TransferService.CreateConnector',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceCreateConnector<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateConnector']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateConnector']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.CreateConnector']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.CreateConnector']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceCreateConnectorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateConnector']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.CreateConnector']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.CreateConnector']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.CreateConnector']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.CreateConnector']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.CreateConnector'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceCreateProfileKey() {
  return [
    '#X-Amz-Target=TransferService.CreateProfile',
    '/#X-Amz-Target=TransferService.CreateProfile',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceCreateProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateProfile']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.CreateProfile']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.CreateProfile']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceCreateProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateProfile']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TransferService.CreateProfile']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.CreateProfile']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.CreateProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.CreateProfile']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.CreateProfile'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceCreateServerKey() {
  return [
    '#X-Amz-Target=TransferService.CreateServer',
    '/#X-Amz-Target=TransferService.CreateServer',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceCreateServer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateServer']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateServer']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.CreateServer']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.CreateServer']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceCreateServerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateServer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TransferService.CreateServer']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.CreateServer']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.CreateServer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.CreateServer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.CreateServer'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceCreateUserKey() {
  return [
    '#X-Amz-Target=TransferService.CreateUser',
    '/#X-Amz-Target=TransferService.CreateUser',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceCreateUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateUser']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.CreateUser']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.CreateUser']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceCreateUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateUser']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TransferService.CreateUser']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=TransferService.CreateUser']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=TransferService.CreateUser']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.CreateUser']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.CreateUser'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceCreateWorkflowKey() {
  return [
    '#X-Amz-Target=TransferService.CreateWorkflow',
    '/#X-Amz-Target=TransferService.CreateWorkflow',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceCreateWorkflow<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateWorkflow']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateWorkflow']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.CreateWorkflow']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.CreateWorkflow']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceCreateWorkflowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateWorkflow']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TransferService.CreateWorkflow']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.CreateWorkflow']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.CreateWorkflow']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.CreateWorkflow']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.CreateWorkflow'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceDeleteAccessKey() {
  return [
    '#X-Amz-Target=TransferService.DeleteAccess',
    '/#X-Amz-Target=TransferService.DeleteAccess',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceDeleteAccess<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteAccess']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteAccess']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.DeleteAccess']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.DeleteAccess']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceDeleteAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteAccess']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TransferService.DeleteAccess']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.DeleteAccess']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DeleteAccess']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DeleteAccess']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.DeleteAccess'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceDeleteAgreementKey() {
  return [
    '#X-Amz-Target=TransferService.DeleteAgreement',
    '/#X-Amz-Target=TransferService.DeleteAgreement',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceDeleteAgreement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteAgreement']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteAgreement']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.DeleteAgreement']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DeleteAgreement']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceDeleteAgreementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteAgreement']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.DeleteAgreement']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.DeleteAgreement']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DeleteAgreement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DeleteAgreement']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.DeleteAgreement'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceDeleteCertificateKey() {
  return [
    '#X-Amz-Target=TransferService.DeleteCertificate',
    '/#X-Amz-Target=TransferService.DeleteCertificate',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceDeleteCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteCertificate']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteCertificate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DeleteCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DeleteCertificate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceDeleteCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteCertificate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.DeleteCertificate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.DeleteCertificate']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DeleteCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DeleteCertificate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=TransferService.DeleteCertificate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceDeleteConnectorKey() {
  return [
    '#X-Amz-Target=TransferService.DeleteConnector',
    '/#X-Amz-Target=TransferService.DeleteConnector',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceDeleteConnector<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteConnector']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteConnector']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.DeleteConnector']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DeleteConnector']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceDeleteConnectorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteConnector']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.DeleteConnector']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.DeleteConnector']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DeleteConnector']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DeleteConnector']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.DeleteConnector'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceDeleteHostKeyKey() {
  return [
    '#X-Amz-Target=TransferService.DeleteHostKey',
    '/#X-Amz-Target=TransferService.DeleteHostKey',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceDeleteHostKey<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteHostKey']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteHostKey']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.DeleteHostKey']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.DeleteHostKey']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceDeleteHostKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteHostKey']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TransferService.DeleteHostKey']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.DeleteHostKey']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DeleteHostKey']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DeleteHostKey']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.DeleteHostKey'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceDeleteProfileKey() {
  return [
    '#X-Amz-Target=TransferService.DeleteProfile',
    '/#X-Amz-Target=TransferService.DeleteProfile',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceDeleteProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteProfile']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.DeleteProfile']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.DeleteProfile']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceDeleteProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteProfile']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TransferService.DeleteProfile']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.DeleteProfile']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DeleteProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DeleteProfile']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.DeleteProfile'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceDeleteServerKey() {
  return [
    '#X-Amz-Target=TransferService.DeleteServer',
    '/#X-Amz-Target=TransferService.DeleteServer',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceDeleteServer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteServer']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteServer']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.DeleteServer']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.DeleteServer']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceDeleteServerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteServer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TransferService.DeleteServer']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.DeleteServer']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DeleteServer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DeleteServer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.DeleteServer'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceDeleteSshPublicKeyKey() {
  return [
    '#X-Amz-Target=TransferService.DeleteSshPublicKey',
    '/#X-Amz-Target=TransferService.DeleteSshPublicKey',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceDeleteSshPublicKey<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteSshPublicKey']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteSshPublicKey']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DeleteSshPublicKey']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DeleteSshPublicKey']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceDeleteSshPublicKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteSshPublicKey']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.DeleteSshPublicKey']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.DeleteSshPublicKey']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DeleteSshPublicKey']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DeleteSshPublicKey']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=TransferService.DeleteSshPublicKey'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceDeleteUserKey() {
  return [
    '#X-Amz-Target=TransferService.DeleteUser',
    '/#X-Amz-Target=TransferService.DeleteUser',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceDeleteUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteUser']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.DeleteUser']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.DeleteUser']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceDeleteUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteUser']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TransferService.DeleteUser']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=TransferService.DeleteUser']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=TransferService.DeleteUser']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DeleteUser']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.DeleteUser'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceDeleteWorkflowKey() {
  return [
    '#X-Amz-Target=TransferService.DeleteWorkflow',
    '/#X-Amz-Target=TransferService.DeleteWorkflow',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceDeleteWorkflow<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteWorkflow']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteWorkflow']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.DeleteWorkflow']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DeleteWorkflow']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceDeleteWorkflowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteWorkflow']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TransferService.DeleteWorkflow']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.DeleteWorkflow']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DeleteWorkflow']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DeleteWorkflow']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.DeleteWorkflow'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceDescribeAccessKey() {
  return [
    '#X-Amz-Target=TransferService.DescribeAccess',
    '/#X-Amz-Target=TransferService.DescribeAccess',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceDescribeAccess<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeAccess']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeAccess']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.DescribeAccess']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DescribeAccess']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceDescribeAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeAccess']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TransferService.DescribeAccess']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.DescribeAccess']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeAccess']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeAccess']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.DescribeAccess'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceDescribeAgreementKey() {
  return [
    '#X-Amz-Target=TransferService.DescribeAgreement',
    '/#X-Amz-Target=TransferService.DescribeAgreement',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceDescribeAgreement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeAgreement']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeAgreement']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DescribeAgreement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DescribeAgreement']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceDescribeAgreementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeAgreement']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.DescribeAgreement']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.DescribeAgreement']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeAgreement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeAgreement']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=TransferService.DescribeAgreement'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceDescribeCertificateKey() {
  return [
    '#X-Amz-Target=TransferService.DescribeCertificate',
    '/#X-Amz-Target=TransferService.DescribeCertificate',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceDescribeCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeCertificate']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeCertificate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DescribeCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DescribeCertificate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceDescribeCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeCertificate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.DescribeCertificate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.DescribeCertificate']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeCertificate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=TransferService.DescribeCertificate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceDescribeConnectorKey() {
  return [
    '#X-Amz-Target=TransferService.DescribeConnector',
    '/#X-Amz-Target=TransferService.DescribeConnector',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceDescribeConnector<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeConnector']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeConnector']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DescribeConnector']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DescribeConnector']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceDescribeConnectorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeConnector']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.DescribeConnector']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.DescribeConnector']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeConnector']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeConnector']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=TransferService.DescribeConnector'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceDescribeExecutionKey() {
  return [
    '#X-Amz-Target=TransferService.DescribeExecution',
    '/#X-Amz-Target=TransferService.DescribeExecution',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceDescribeExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeExecution']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeExecution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DescribeExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DescribeExecution']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceDescribeExecutionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeExecution']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.DescribeExecution']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.DescribeExecution']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeExecution']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=TransferService.DescribeExecution'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceDescribeHostKeyKey() {
  return [
    '#X-Amz-Target=TransferService.DescribeHostKey',
    '/#X-Amz-Target=TransferService.DescribeHostKey',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceDescribeHostKey<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeHostKey']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeHostKey']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.DescribeHostKey']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DescribeHostKey']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceDescribeHostKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeHostKey']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.DescribeHostKey']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.DescribeHostKey']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeHostKey']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeHostKey']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.DescribeHostKey'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceDescribeProfileKey() {
  return [
    '#X-Amz-Target=TransferService.DescribeProfile',
    '/#X-Amz-Target=TransferService.DescribeProfile',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceDescribeProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeProfile']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.DescribeProfile']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DescribeProfile']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceDescribeProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeProfile']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.DescribeProfile']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.DescribeProfile']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeProfile']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.DescribeProfile'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceDescribeSecurityPolicyKey() {
  return [
    '#X-Amz-Target=TransferService.DescribeSecurityPolicy',
    '/#X-Amz-Target=TransferService.DescribeSecurityPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceDescribeSecurityPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeSecurityPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeSecurityPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DescribeSecurityPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DescribeSecurityPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceDescribeSecurityPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=TransferService.DescribeSecurityPolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.DescribeSecurityPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.DescribeSecurityPolicy']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeSecurityPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeSecurityPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=TransferService.DescribeSecurityPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceDescribeServerKey() {
  return [
    '#X-Amz-Target=TransferService.DescribeServer',
    '/#X-Amz-Target=TransferService.DescribeServer',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceDescribeServer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeServer']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeServer']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.DescribeServer']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DescribeServer']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceDescribeServerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeServer']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TransferService.DescribeServer']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.DescribeServer']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeServer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeServer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.DescribeServer'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceDescribeUserKey() {
  return [
    '#X-Amz-Target=TransferService.DescribeUser',
    '/#X-Amz-Target=TransferService.DescribeUser',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceDescribeUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeUser']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.DescribeUser']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.DescribeUser']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceDescribeUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeUser']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TransferService.DescribeUser']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.DescribeUser']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeUser']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.DescribeUser'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceDescribeWorkflowKey() {
  return [
    '#X-Amz-Target=TransferService.DescribeWorkflow',
    '/#X-Amz-Target=TransferService.DescribeWorkflow',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceDescribeWorkflow<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeWorkflow']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeWorkflow']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.DescribeWorkflow']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DescribeWorkflow']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceDescribeWorkflowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeWorkflow']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.DescribeWorkflow']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.DescribeWorkflow']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeWorkflow']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeWorkflow']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.DescribeWorkflow'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceImportCertificateKey() {
  return [
    '#X-Amz-Target=TransferService.ImportCertificate',
    '/#X-Amz-Target=TransferService.ImportCertificate',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceImportCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ImportCertificate']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TransferService.ImportCertificate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.ImportCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.ImportCertificate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceImportCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TransferService.ImportCertificate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.ImportCertificate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.ImportCertificate']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ImportCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ImportCertificate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=TransferService.ImportCertificate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceImportHostKeyKey() {
  return [
    '#X-Amz-Target=TransferService.ImportHostKey',
    '/#X-Amz-Target=TransferService.ImportHostKey',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceImportHostKey<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ImportHostKey']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.ImportHostKey']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.ImportHostKey']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.ImportHostKey']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceImportHostKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.ImportHostKey']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TransferService.ImportHostKey']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.ImportHostKey']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ImportHostKey']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ImportHostKey']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.ImportHostKey'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceImportSshPublicKeyKey() {
  return [
    '#X-Amz-Target=TransferService.ImportSshPublicKey',
    '/#X-Amz-Target=TransferService.ImportSshPublicKey',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceImportSshPublicKey<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ImportSshPublicKey']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TransferService.ImportSshPublicKey']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.ImportSshPublicKey']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.ImportSshPublicKey']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceImportSshPublicKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TransferService.ImportSshPublicKey']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.ImportSshPublicKey']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.ImportSshPublicKey']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ImportSshPublicKey']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ImportSshPublicKey']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=TransferService.ImportSshPublicKey'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceListAccessesKey() {
  return [
    '#X-Amz-Target=TransferService.ListAccesses',
    '/#X-Amz-Target=TransferService.ListAccesses',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceListAccesses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListAccesses']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListAccesses']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListAccesses']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListAccesses']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceListAccessesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListAccesses']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListAccesses']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.ListAccesses']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListAccesses']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListAccesses']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.ListAccesses'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceListAgreementsKey() {
  return [
    '#X-Amz-Target=TransferService.ListAgreements',
    '/#X-Amz-Target=TransferService.ListAgreements',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceListAgreements<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListAgreements']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListAgreements']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListAgreements']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.ListAgreements']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceListAgreementsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListAgreements']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListAgreements']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.ListAgreements']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListAgreements']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListAgreements']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.ListAgreements'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceListCertificatesKey() {
  return [
    '#X-Amz-Target=TransferService.ListCertificates',
    '/#X-Amz-Target=TransferService.ListCertificates',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceListCertificates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListCertificates']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListCertificates']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListCertificates']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.ListCertificates']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceListCertificatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListCertificates']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.ListCertificates']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.ListCertificates']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListCertificates']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListCertificates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.ListCertificates'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceListConnectorsKey() {
  return [
    '#X-Amz-Target=TransferService.ListConnectors',
    '/#X-Amz-Target=TransferService.ListConnectors',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceListConnectors<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListConnectors']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListConnectors']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListConnectors']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.ListConnectors']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceListConnectorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListConnectors']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListConnectors']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.ListConnectors']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListConnectors']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListConnectors']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.ListConnectors'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceListExecutionsKey() {
  return [
    '#X-Amz-Target=TransferService.ListExecutions',
    '/#X-Amz-Target=TransferService.ListExecutions',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceListExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListExecutions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListExecutions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListExecutions']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.ListExecutions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceListExecutionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListExecutions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListExecutions']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.ListExecutions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListExecutions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListExecutions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.ListExecutions'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceListHostKeysKey() {
  return [
    '#X-Amz-Target=TransferService.ListHostKeys',
    '/#X-Amz-Target=TransferService.ListHostKeys',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceListHostKeys<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListHostKeys']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListHostKeys']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListHostKeys']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListHostKeys']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceListHostKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListHostKeys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListHostKeys']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.ListHostKeys']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListHostKeys']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListHostKeys']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.ListHostKeys'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceListProfilesKey() {
  return [
    '#X-Amz-Target=TransferService.ListProfiles',
    '/#X-Amz-Target=TransferService.ListProfiles',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceListProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListProfiles']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListProfiles']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListProfiles']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListProfiles']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceListProfilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListProfiles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListProfiles']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.ListProfiles']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListProfiles']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListProfiles']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.ListProfiles'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceListSecurityPoliciesKey() {
  return [
    '#X-Amz-Target=TransferService.ListSecurityPolicies',
    '/#X-Amz-Target=TransferService.ListSecurityPolicies',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceListSecurityPolicies<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListSecurityPolicies']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListSecurityPolicies']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.ListSecurityPolicies']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.ListSecurityPolicies']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceListSecurityPoliciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListSecurityPolicies']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.ListSecurityPolicies']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.ListSecurityPolicies']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListSecurityPolicies']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListSecurityPolicies']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=TransferService.ListSecurityPolicies'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceListServersKey() {
  return [
    '#X-Amz-Target=TransferService.ListServers',
    '/#X-Amz-Target=TransferService.ListServers',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceListServers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListServers']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListServers']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListServers']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListServers']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceListServersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListServers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListServers']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListServers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListServers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListServers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.ListServers'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceListTagsForResourceKey() {
  return [
    '#X-Amz-Target=TransferService.ListTagsForResource',
    '/#X-Amz-Target=TransferService.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListTagsForResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListTagsForResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.ListTagsForResource']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=TransferService.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceListUsersKey() {
  return [
    '#X-Amz-Target=TransferService.ListUsers',
    '/#X-Amz-Target=TransferService.ListUsers',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceListUsers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListUsers']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListUsers']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListUsers']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListUsers']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceListUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListUsers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListUsers']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListUsers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListUsers']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListUsers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.ListUsers'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceListWorkflowsKey() {
  return [
    '#X-Amz-Target=TransferService.ListWorkflows',
    '/#X-Amz-Target=TransferService.ListWorkflows',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceListWorkflows<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListWorkflows']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListWorkflows']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListWorkflows']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListWorkflows']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceListWorkflowsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListWorkflows']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListWorkflows']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.ListWorkflows']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListWorkflows']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListWorkflows']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.ListWorkflows'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceSendWorkflowStepStateKey() {
  return [
    '#X-Amz-Target=TransferService.SendWorkflowStepState',
    '/#X-Amz-Target=TransferService.SendWorkflowStepState',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceSendWorkflowStepState<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.SendWorkflowStepState']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TransferService.SendWorkflowStepState']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.SendWorkflowStepState']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.SendWorkflowStepState']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceSendWorkflowStepStateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TransferService.SendWorkflowStepState']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.SendWorkflowStepState']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.SendWorkflowStepState']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.SendWorkflowStepState']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.SendWorkflowStepState']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=TransferService.SendWorkflowStepState'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceStartFileTransferKey() {
  return [
    '#X-Amz-Target=TransferService.StartFileTransfer',
    '/#X-Amz-Target=TransferService.StartFileTransfer',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceStartFileTransfer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.StartFileTransfer']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TransferService.StartFileTransfer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.StartFileTransfer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.StartFileTransfer']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceStartFileTransferKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TransferService.StartFileTransfer']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.StartFileTransfer']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.StartFileTransfer']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.StartFileTransfer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.StartFileTransfer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=TransferService.StartFileTransfer'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceStartServerKey() {
  return [
    '#X-Amz-Target=TransferService.StartServer',
    '/#X-Amz-Target=TransferService.StartServer',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceStartServer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.StartServer']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.StartServer']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.StartServer']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.StartServer']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceStartServerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.StartServer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TransferService.StartServer']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=TransferService.StartServer']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.StartServer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.StartServer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.StartServer'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceStopServerKey() {
  return [
    '#X-Amz-Target=TransferService.StopServer',
    '/#X-Amz-Target=TransferService.StopServer',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceStopServer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.StopServer']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.StopServer']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.StopServer']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.StopServer']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceStopServerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.StopServer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TransferService.StopServer']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=TransferService.StopServer']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=TransferService.StopServer']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.StopServer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.StopServer'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceTagResourceKey() {
  return [
    '#X-Amz-Target=TransferService.TagResource',
    '/#X-Amz-Target=TransferService.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.TagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.TagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceTagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.TagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TransferService.TagResource']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=TransferService.TagResource']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.TagResource'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceTestIdentityProviderKey() {
  return [
    '#X-Amz-Target=TransferService.TestIdentityProvider',
    '/#X-Amz-Target=TransferService.TestIdentityProvider',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceTestIdentityProvider<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.TestIdentityProvider']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TransferService.TestIdentityProvider']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.TestIdentityProvider']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.TestIdentityProvider']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceTestIdentityProviderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TransferService.TestIdentityProvider']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.TestIdentityProvider']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.TestIdentityProvider']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.TestIdentityProvider']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.TestIdentityProvider']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=TransferService.TestIdentityProvider'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceUntagResourceKey() {
  return [
    '#X-Amz-Target=TransferService.UntagResource',
    '/#X-Amz-Target=TransferService.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.UntagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceUntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.UntagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TransferService.UntagResource']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.UntagResource']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.UntagResource'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceUpdateAccessKey() {
  return [
    '#X-Amz-Target=TransferService.UpdateAccess',
    '/#X-Amz-Target=TransferService.UpdateAccess',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceUpdateAccess<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateAccess']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateAccess']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.UpdateAccess']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.UpdateAccess']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceUpdateAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateAccess']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TransferService.UpdateAccess']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.UpdateAccess']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.UpdateAccess']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.UpdateAccess']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.UpdateAccess'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceUpdateAgreementKey() {
  return [
    '#X-Amz-Target=TransferService.UpdateAgreement',
    '/#X-Amz-Target=TransferService.UpdateAgreement',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceUpdateAgreement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateAgreement']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateAgreement']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.UpdateAgreement']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.UpdateAgreement']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceUpdateAgreementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateAgreement']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.UpdateAgreement']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.UpdateAgreement']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.UpdateAgreement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.UpdateAgreement']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.UpdateAgreement'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceUpdateCertificateKey() {
  return [
    '#X-Amz-Target=TransferService.UpdateCertificate',
    '/#X-Amz-Target=TransferService.UpdateCertificate',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceUpdateCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateCertificate']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateCertificate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.UpdateCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.UpdateCertificate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceUpdateCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateCertificate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.UpdateCertificate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.UpdateCertificate']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.UpdateCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.UpdateCertificate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=TransferService.UpdateCertificate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceUpdateConnectorKey() {
  return [
    '#X-Amz-Target=TransferService.UpdateConnector',
    '/#X-Amz-Target=TransferService.UpdateConnector',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceUpdateConnector<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateConnector']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateConnector']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.UpdateConnector']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.UpdateConnector']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceUpdateConnectorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateConnector']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.UpdateConnector']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.UpdateConnector']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.UpdateConnector']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.UpdateConnector']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.UpdateConnector'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceUpdateHostKeyKey() {
  return [
    '#X-Amz-Target=TransferService.UpdateHostKey',
    '/#X-Amz-Target=TransferService.UpdateHostKey',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceUpdateHostKey<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateHostKey']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateHostKey']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.UpdateHostKey']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.UpdateHostKey']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceUpdateHostKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateHostKey']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TransferService.UpdateHostKey']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.UpdateHostKey']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.UpdateHostKey']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.UpdateHostKey']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.UpdateHostKey'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceUpdateProfileKey() {
  return [
    '#X-Amz-Target=TransferService.UpdateProfile',
    '/#X-Amz-Target=TransferService.UpdateProfile',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceUpdateProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateProfile']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.UpdateProfile']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.UpdateProfile']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceUpdateProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateProfile']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TransferService.UpdateProfile']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.UpdateProfile']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.UpdateProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.UpdateProfile']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.UpdateProfile'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceUpdateServerKey() {
  return [
    '#X-Amz-Target=TransferService.UpdateServer',
    '/#X-Amz-Target=TransferService.UpdateServer',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceUpdateServer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateServer']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateServer']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.UpdateServer']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.UpdateServer']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceUpdateServerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateServer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TransferService.UpdateServer']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=TransferService.UpdateServer']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.UpdateServer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.UpdateServer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.UpdateServer'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTransferServiceUpdateUserKey() {
  return [
    '#X-Amz-Target=TransferService.UpdateUser',
    '/#X-Amz-Target=TransferService.UpdateUser',
    'POST',
  ] as const
}

export function usePostXAmzTargetTransferServiceUpdateUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateUser']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.UpdateUser']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.UpdateUser']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTransferServiceUpdateUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateUser']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=TransferService.UpdateUser']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=TransferService.UpdateUser']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=TransferService.UpdateUser']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.UpdateUser']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=TransferService.UpdateUser'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

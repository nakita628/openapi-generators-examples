import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostXAmzTargetTransferServiceCreateAccessMutationKey() {
  return [
    '#X-Amz-Target=TransferService.CreateAccess',
    '/#X-Amz-Target=TransferService.CreateAccess',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceCreateAccessMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateAccess']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateAccess']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.CreateAccess']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.CreateAccess']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceCreateAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.CreateAccess'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceCreateAccess<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateAccess']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateAccess']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.CreateAccess']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.CreateAccess']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceCreateAccessMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceCreateAgreementMutationKey() {
  return [
    '#X-Amz-Target=TransferService.CreateAgreement',
    '/#X-Amz-Target=TransferService.CreateAgreement',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceCreateAgreementMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateAgreement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateAgreement']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.CreateAgreement']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.CreateAgreement']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceCreateAgreementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.CreateAgreement'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceCreateAgreement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateAgreement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateAgreement']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.CreateAgreement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.CreateAgreement']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceCreateAgreementMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceCreateConnectorMutationKey() {
  return [
    '#X-Amz-Target=TransferService.CreateConnector',
    '/#X-Amz-Target=TransferService.CreateConnector',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceCreateConnectorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateConnector']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateConnector']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.CreateConnector']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.CreateConnector']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceCreateConnectorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.CreateConnector'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceCreateConnector<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateConnector']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateConnector']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.CreateConnector']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.CreateConnector']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceCreateConnectorMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceCreateProfileMutationKey() {
  return [
    '#X-Amz-Target=TransferService.CreateProfile',
    '/#X-Amz-Target=TransferService.CreateProfile',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceCreateProfileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.CreateProfile']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.CreateProfile']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceCreateProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.CreateProfile'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceCreateProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateProfile']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.CreateProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.CreateProfile']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceCreateProfileMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceCreateServerMutationKey() {
  return [
    '#X-Amz-Target=TransferService.CreateServer',
    '/#X-Amz-Target=TransferService.CreateServer',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceCreateServerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateServer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateServer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.CreateServer']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.CreateServer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceCreateServerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.CreateServer'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceCreateServer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateServer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateServer']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.CreateServer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.CreateServer']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceCreateServerMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceCreateUserMutationKey() {
  return [
    '#X-Amz-Target=TransferService.CreateUser',
    '/#X-Amz-Target=TransferService.CreateUser',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceCreateUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateUser']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.CreateUser']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.CreateUser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceCreateUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.CreateUser'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceCreateUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateUser']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateUser']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=TransferService.CreateUser']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.CreateUser']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceCreateUserMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceCreateWorkflowMutationKey() {
  return [
    '#X-Amz-Target=TransferService.CreateWorkflow',
    '/#X-Amz-Target=TransferService.CreateWorkflow',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceCreateWorkflowMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateWorkflow']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateWorkflow']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.CreateWorkflow']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.CreateWorkflow']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceCreateWorkflowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.CreateWorkflow'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceCreateWorkflow<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateWorkflow']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.CreateWorkflow']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.CreateWorkflow']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.CreateWorkflow']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceCreateWorkflowMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceDeleteAccessMutationKey() {
  return [
    '#X-Amz-Target=TransferService.DeleteAccess',
    '/#X-Amz-Target=TransferService.DeleteAccess',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceDeleteAccessMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteAccess']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteAccess']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.DeleteAccess']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.DeleteAccess']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceDeleteAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.DeleteAccess'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceDeleteAccess<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteAccess']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteAccess']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DeleteAccess']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DeleteAccess']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceDeleteAccessMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceDeleteAgreementMutationKey() {
  return [
    '#X-Amz-Target=TransferService.DeleteAgreement',
    '/#X-Amz-Target=TransferService.DeleteAgreement',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceDeleteAgreementMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteAgreement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteAgreement']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.DeleteAgreement']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DeleteAgreement']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceDeleteAgreementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.DeleteAgreement'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceDeleteAgreement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteAgreement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteAgreement']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DeleteAgreement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DeleteAgreement']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceDeleteAgreementMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceDeleteCertificateMutationKey() {
  return [
    '#X-Amz-Target=TransferService.DeleteCertificate',
    '/#X-Amz-Target=TransferService.DeleteCertificate',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceDeleteCertificateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteCertificate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DeleteCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DeleteCertificate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceDeleteCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.DeleteCertificate'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceDeleteCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteCertificate']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DeleteCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DeleteCertificate']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceDeleteCertificateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceDeleteConnectorMutationKey() {
  return [
    '#X-Amz-Target=TransferService.DeleteConnector',
    '/#X-Amz-Target=TransferService.DeleteConnector',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceDeleteConnectorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteConnector']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteConnector']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.DeleteConnector']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DeleteConnector']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceDeleteConnectorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.DeleteConnector'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceDeleteConnector<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteConnector']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteConnector']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DeleteConnector']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DeleteConnector']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceDeleteConnectorMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceDeleteHostKeyMutationKey() {
  return [
    '#X-Amz-Target=TransferService.DeleteHostKey',
    '/#X-Amz-Target=TransferService.DeleteHostKey',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceDeleteHostKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteHostKey']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteHostKey']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.DeleteHostKey']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.DeleteHostKey']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceDeleteHostKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.DeleteHostKey'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceDeleteHostKey<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteHostKey']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteHostKey']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DeleteHostKey']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DeleteHostKey']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceDeleteHostKeyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceDeleteProfileMutationKey() {
  return [
    '#X-Amz-Target=TransferService.DeleteProfile',
    '/#X-Amz-Target=TransferService.DeleteProfile',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceDeleteProfileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.DeleteProfile']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.DeleteProfile']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceDeleteProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.DeleteProfile'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceDeleteProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteProfile']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DeleteProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DeleteProfile']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceDeleteProfileMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceDeleteServerMutationKey() {
  return [
    '#X-Amz-Target=TransferService.DeleteServer',
    '/#X-Amz-Target=TransferService.DeleteServer',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceDeleteServerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteServer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteServer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.DeleteServer']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.DeleteServer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceDeleteServerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.DeleteServer'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceDeleteServer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteServer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteServer']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DeleteServer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DeleteServer']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceDeleteServerMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceDeleteSshPublicKeyMutationKey() {
  return [
    '#X-Amz-Target=TransferService.DeleteSshPublicKey',
    '/#X-Amz-Target=TransferService.DeleteSshPublicKey',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceDeleteSshPublicKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteSshPublicKey']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteSshPublicKey']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DeleteSshPublicKey']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DeleteSshPublicKey']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceDeleteSshPublicKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.DeleteSshPublicKey'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceDeleteSshPublicKey<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteSshPublicKey']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=TransferService.DeleteSshPublicKey']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DeleteSshPublicKey']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DeleteSshPublicKey']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceDeleteSshPublicKeyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceDeleteUserMutationKey() {
  return [
    '#X-Amz-Target=TransferService.DeleteUser',
    '/#X-Amz-Target=TransferService.DeleteUser',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceDeleteUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteUser']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.DeleteUser']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.DeleteUser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceDeleteUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.DeleteUser'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceDeleteUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteUser']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteUser']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=TransferService.DeleteUser']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DeleteUser']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceDeleteUserMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceDeleteWorkflowMutationKey() {
  return [
    '#X-Amz-Target=TransferService.DeleteWorkflow',
    '/#X-Amz-Target=TransferService.DeleteWorkflow',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceDeleteWorkflowMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteWorkflow']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteWorkflow']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.DeleteWorkflow']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DeleteWorkflow']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceDeleteWorkflowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.DeleteWorkflow'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceDeleteWorkflow<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteWorkflow']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.DeleteWorkflow']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DeleteWorkflow']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DeleteWorkflow']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceDeleteWorkflowMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceDescribeAccessMutationKey() {
  return [
    '#X-Amz-Target=TransferService.DescribeAccess',
    '/#X-Amz-Target=TransferService.DescribeAccess',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceDescribeAccessMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeAccess']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeAccess']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.DescribeAccess']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DescribeAccess']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceDescribeAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.DescribeAccess'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceDescribeAccess<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeAccess']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeAccess']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeAccess']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeAccess']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceDescribeAccessMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceDescribeAgreementMutationKey() {
  return [
    '#X-Amz-Target=TransferService.DescribeAgreement',
    '/#X-Amz-Target=TransferService.DescribeAgreement',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceDescribeAgreementMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeAgreement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeAgreement']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DescribeAgreement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DescribeAgreement']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceDescribeAgreementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.DescribeAgreement'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceDescribeAgreement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeAgreement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeAgreement']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeAgreement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeAgreement']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceDescribeAgreementMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceDescribeCertificateMutationKey() {
  return [
    '#X-Amz-Target=TransferService.DescribeCertificate',
    '/#X-Amz-Target=TransferService.DescribeCertificate',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceDescribeCertificateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeCertificate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DescribeCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DescribeCertificate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceDescribeCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=TransferService.DescribeCertificate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceDescribeCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=TransferService.DescribeCertificate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeCertificate']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceDescribeCertificateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceDescribeConnectorMutationKey() {
  return [
    '#X-Amz-Target=TransferService.DescribeConnector',
    '/#X-Amz-Target=TransferService.DescribeConnector',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceDescribeConnectorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeConnector']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeConnector']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DescribeConnector']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DescribeConnector']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceDescribeConnectorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.DescribeConnector'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceDescribeConnector<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeConnector']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeConnector']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeConnector']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeConnector']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceDescribeConnectorMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceDescribeExecutionMutationKey() {
  return [
    '#X-Amz-Target=TransferService.DescribeExecution',
    '/#X-Amz-Target=TransferService.DescribeExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceDescribeExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeExecution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DescribeExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DescribeExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceDescribeExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.DescribeExecution'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceDescribeExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeExecution']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeExecution']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceDescribeExecutionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceDescribeHostKeyMutationKey() {
  return [
    '#X-Amz-Target=TransferService.DescribeHostKey',
    '/#X-Amz-Target=TransferService.DescribeHostKey',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceDescribeHostKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeHostKey']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeHostKey']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.DescribeHostKey']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DescribeHostKey']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceDescribeHostKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.DescribeHostKey'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceDescribeHostKey<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeHostKey']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeHostKey']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeHostKey']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeHostKey']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceDescribeHostKeyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceDescribeProfileMutationKey() {
  return [
    '#X-Amz-Target=TransferService.DescribeProfile',
    '/#X-Amz-Target=TransferService.DescribeProfile',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceDescribeProfileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.DescribeProfile']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DescribeProfile']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceDescribeProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.DescribeProfile'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceDescribeProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeProfile']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeProfile']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceDescribeProfileMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceDescribeSecurityPolicyMutationKey() {
  return [
    '#X-Amz-Target=TransferService.DescribeSecurityPolicy',
    '/#X-Amz-Target=TransferService.DescribeSecurityPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceDescribeSecurityPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeSecurityPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeSecurityPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DescribeSecurityPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DescribeSecurityPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceDescribeSecurityPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=TransferService.DescribeSecurityPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceDescribeSecurityPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeSecurityPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=TransferService.DescribeSecurityPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeSecurityPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeSecurityPolicy']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceDescribeSecurityPolicyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceDescribeServerMutationKey() {
  return [
    '#X-Amz-Target=TransferService.DescribeServer',
    '/#X-Amz-Target=TransferService.DescribeServer',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceDescribeServerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeServer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeServer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.DescribeServer']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DescribeServer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceDescribeServerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.DescribeServer'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceDescribeServer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeServer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeServer']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeServer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeServer']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceDescribeServerMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceDescribeUserMutationKey() {
  return [
    '#X-Amz-Target=TransferService.DescribeUser',
    '/#X-Amz-Target=TransferService.DescribeUser',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceDescribeUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeUser']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.DescribeUser']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.DescribeUser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceDescribeUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.DescribeUser'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceDescribeUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeUser']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeUser']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeUser']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceDescribeUserMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceDescribeWorkflowMutationKey() {
  return [
    '#X-Amz-Target=TransferService.DescribeWorkflow',
    '/#X-Amz-Target=TransferService.DescribeWorkflow',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceDescribeWorkflowMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeWorkflow']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeWorkflow']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.DescribeWorkflow']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.DescribeWorkflow']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceDescribeWorkflowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.DescribeWorkflow'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceDescribeWorkflow<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeWorkflow']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.DescribeWorkflow']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeWorkflow']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.DescribeWorkflow']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceDescribeWorkflowMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceImportCertificateMutationKey() {
  return [
    '#X-Amz-Target=TransferService.ImportCertificate',
    '/#X-Amz-Target=TransferService.ImportCertificate',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceImportCertificateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ImportCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TransferService.ImportCertificate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.ImportCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.ImportCertificate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceImportCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.ImportCertificate'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceImportCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ImportCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.ImportCertificate']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ImportCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ImportCertificate']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceImportCertificateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceImportHostKeyMutationKey() {
  return [
    '#X-Amz-Target=TransferService.ImportHostKey',
    '/#X-Amz-Target=TransferService.ImportHostKey',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceImportHostKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ImportHostKey']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.ImportHostKey']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.ImportHostKey']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.ImportHostKey']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceImportHostKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.ImportHostKey'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceImportHostKey<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ImportHostKey']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.ImportHostKey']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ImportHostKey']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ImportHostKey']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceImportHostKeyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceImportSshPublicKeyMutationKey() {
  return [
    '#X-Amz-Target=TransferService.ImportSshPublicKey',
    '/#X-Amz-Target=TransferService.ImportSshPublicKey',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceImportSshPublicKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ImportSshPublicKey']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TransferService.ImportSshPublicKey']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.ImportSshPublicKey']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.ImportSshPublicKey']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceImportSshPublicKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.ImportSshPublicKey'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceImportSshPublicKey<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ImportSshPublicKey']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=TransferService.ImportSshPublicKey']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ImportSshPublicKey']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ImportSshPublicKey']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceImportSshPublicKeyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceListAccessesMutationKey() {
  return [
    '#X-Amz-Target=TransferService.ListAccesses',
    '/#X-Amz-Target=TransferService.ListAccesses',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceListAccessesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListAccesses']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListAccesses']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListAccesses']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListAccesses']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceListAccessesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.ListAccesses'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceListAccesses<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListAccesses']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListAccesses']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListAccesses']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListAccesses']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceListAccessesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceListAgreementsMutationKey() {
  return [
    '#X-Amz-Target=TransferService.ListAgreements',
    '/#X-Amz-Target=TransferService.ListAgreements',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceListAgreementsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListAgreements']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListAgreements']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListAgreements']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.ListAgreements']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceListAgreementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.ListAgreements'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceListAgreements<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListAgreements']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListAgreements']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListAgreements']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListAgreements']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceListAgreementsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceListCertificatesMutationKey() {
  return [
    '#X-Amz-Target=TransferService.ListCertificates',
    '/#X-Amz-Target=TransferService.ListCertificates',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceListCertificatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListCertificates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListCertificates']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListCertificates']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.ListCertificates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceListCertificatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.ListCertificates'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceListCertificates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListCertificates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListCertificates']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListCertificates']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListCertificates']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceListCertificatesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceListConnectorsMutationKey() {
  return [
    '#X-Amz-Target=TransferService.ListConnectors',
    '/#X-Amz-Target=TransferService.ListConnectors',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceListConnectorsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListConnectors']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListConnectors']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListConnectors']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.ListConnectors']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceListConnectorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.ListConnectors'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceListConnectors<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListConnectors']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListConnectors']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListConnectors']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListConnectors']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceListConnectorsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceListExecutionsMutationKey() {
  return [
    '#X-Amz-Target=TransferService.ListExecutions',
    '/#X-Amz-Target=TransferService.ListExecutions',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceListExecutionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListExecutions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListExecutions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListExecutions']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.ListExecutions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceListExecutionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.ListExecutions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceListExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListExecutions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListExecutions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListExecutions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListExecutions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceListExecutionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceListHostKeysMutationKey() {
  return [
    '#X-Amz-Target=TransferService.ListHostKeys',
    '/#X-Amz-Target=TransferService.ListHostKeys',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceListHostKeysMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListHostKeys']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListHostKeys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListHostKeys']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListHostKeys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceListHostKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.ListHostKeys'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceListHostKeys<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListHostKeys']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListHostKeys']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListHostKeys']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListHostKeys']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceListHostKeysMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceListProfilesMutationKey() {
  return [
    '#X-Amz-Target=TransferService.ListProfiles',
    '/#X-Amz-Target=TransferService.ListProfiles',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceListProfilesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListProfiles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListProfiles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListProfiles']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListProfiles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceListProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.ListProfiles'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceListProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListProfiles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListProfiles']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListProfiles']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListProfiles']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceListProfilesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceListSecurityPoliciesMutationKey() {
  return [
    '#X-Amz-Target=TransferService.ListSecurityPolicies',
    '/#X-Amz-Target=TransferService.ListSecurityPolicies',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceListSecurityPoliciesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListSecurityPolicies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListSecurityPolicies']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.ListSecurityPolicies']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.ListSecurityPolicies']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceListSecurityPoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=TransferService.ListSecurityPolicies'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceListSecurityPolicies<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListSecurityPolicies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=TransferService.ListSecurityPolicies']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListSecurityPolicies']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListSecurityPolicies']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceListSecurityPoliciesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceListServersMutationKey() {
  return [
    '#X-Amz-Target=TransferService.ListServers',
    '/#X-Amz-Target=TransferService.ListServers',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceListServersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListServers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListServers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListServers']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListServers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceListServersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.ListServers'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceListServers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListServers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListServers']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListServers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListServers']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceListServersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=TransferService.ListTagsForResource',
    '/#X-Amz-Target=TransferService.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=TransferService.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=TransferService.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListTagsForResource']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceListTagsForResourceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceListUsersMutationKey() {
  return [
    '#X-Amz-Target=TransferService.ListUsers',
    '/#X-Amz-Target=TransferService.ListUsers',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceListUsersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListUsers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListUsers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListUsers']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListUsers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceListUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.ListUsers'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceListUsers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListUsers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListUsers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListUsers']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListUsers']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceListUsersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceListWorkflowsMutationKey() {
  return [
    '#X-Amz-Target=TransferService.ListWorkflows',
    '/#X-Amz-Target=TransferService.ListWorkflows',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceListWorkflowsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListWorkflows']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListWorkflows']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListWorkflows']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.ListWorkflows']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceListWorkflowsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.ListWorkflows'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceListWorkflows<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListWorkflows']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.ListWorkflows']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListWorkflows']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.ListWorkflows']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceListWorkflowsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceSendWorkflowStepStateMutationKey() {
  return [
    '#X-Amz-Target=TransferService.SendWorkflowStepState',
    '/#X-Amz-Target=TransferService.SendWorkflowStepState',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceSendWorkflowStepStateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.SendWorkflowStepState']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TransferService.SendWorkflowStepState']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.SendWorkflowStepState']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.SendWorkflowStepState']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceSendWorkflowStepStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=TransferService.SendWorkflowStepState'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceSendWorkflowStepState<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.SendWorkflowStepState']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=TransferService.SendWorkflowStepState']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.SendWorkflowStepState']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.SendWorkflowStepState']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceSendWorkflowStepStateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceStartFileTransferMutationKey() {
  return [
    '#X-Amz-Target=TransferService.StartFileTransfer',
    '/#X-Amz-Target=TransferService.StartFileTransfer',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceStartFileTransferMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.StartFileTransfer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TransferService.StartFileTransfer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.StartFileTransfer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.StartFileTransfer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceStartFileTransferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.StartFileTransfer'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceStartFileTransfer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.StartFileTransfer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.StartFileTransfer']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.StartFileTransfer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.StartFileTransfer']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceStartFileTransferMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceStartServerMutationKey() {
  return [
    '#X-Amz-Target=TransferService.StartServer',
    '/#X-Amz-Target=TransferService.StartServer',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceStartServerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.StartServer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.StartServer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.StartServer']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.StartServer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceStartServerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.StartServer'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceStartServer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.StartServer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.StartServer']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.StartServer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.StartServer']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceStartServerMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceStopServerMutationKey() {
  return [
    '#X-Amz-Target=TransferService.StopServer',
    '/#X-Amz-Target=TransferService.StopServer',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceStopServerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.StopServer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.StopServer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.StopServer']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.StopServer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceStopServerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.StopServer'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceStopServer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.StopServer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.StopServer']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=TransferService.StopServer']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.StopServer']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceStopServerMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceTagResourceMutationKey() {
  return [
    '#X-Amz-Target=TransferService.TagResource',
    '/#X-Amz-Target=TransferService.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceTagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.TagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.TagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.TagResource']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceTagResourceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceTestIdentityProviderMutationKey() {
  return [
    '#X-Amz-Target=TransferService.TestIdentityProvider',
    '/#X-Amz-Target=TransferService.TestIdentityProvider',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceTestIdentityProviderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.TestIdentityProvider']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TransferService.TestIdentityProvider']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.TestIdentityProvider']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.TestIdentityProvider']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceTestIdentityProviderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=TransferService.TestIdentityProvider'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceTestIdentityProvider<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.TestIdentityProvider']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=TransferService.TestIdentityProvider']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.TestIdentityProvider']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.TestIdentityProvider']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceTestIdentityProviderMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceUntagResourceMutationKey() {
  return [
    '#X-Amz-Target=TransferService.UntagResource',
    '/#X-Amz-Target=TransferService.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.UntagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.UntagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.UntagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.UntagResource']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceUntagResourceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceUpdateAccessMutationKey() {
  return [
    '#X-Amz-Target=TransferService.UpdateAccess',
    '/#X-Amz-Target=TransferService.UpdateAccess',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceUpdateAccessMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateAccess']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateAccess']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.UpdateAccess']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.UpdateAccess']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceUpdateAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.UpdateAccess'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceUpdateAccess<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateAccess']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateAccess']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.UpdateAccess']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.UpdateAccess']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceUpdateAccessMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceUpdateAgreementMutationKey() {
  return [
    '#X-Amz-Target=TransferService.UpdateAgreement',
    '/#X-Amz-Target=TransferService.UpdateAgreement',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceUpdateAgreementMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateAgreement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateAgreement']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.UpdateAgreement']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.UpdateAgreement']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceUpdateAgreementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.UpdateAgreement'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceUpdateAgreement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateAgreement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateAgreement']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.UpdateAgreement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.UpdateAgreement']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceUpdateAgreementMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceUpdateCertificateMutationKey() {
  return [
    '#X-Amz-Target=TransferService.UpdateCertificate',
    '/#X-Amz-Target=TransferService.UpdateCertificate',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceUpdateCertificateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateCertificate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.UpdateCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.UpdateCertificate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceUpdateCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.UpdateCertificate'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceUpdateCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateCertificate']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.UpdateCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.UpdateCertificate']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceUpdateCertificateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceUpdateConnectorMutationKey() {
  return [
    '#X-Amz-Target=TransferService.UpdateConnector',
    '/#X-Amz-Target=TransferService.UpdateConnector',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceUpdateConnectorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateConnector']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateConnector']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.UpdateConnector']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=TransferService.UpdateConnector']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceUpdateConnectorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.UpdateConnector'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceUpdateConnector<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateConnector']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateConnector']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.UpdateConnector']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.UpdateConnector']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceUpdateConnectorMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceUpdateHostKeyMutationKey() {
  return [
    '#X-Amz-Target=TransferService.UpdateHostKey',
    '/#X-Amz-Target=TransferService.UpdateHostKey',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceUpdateHostKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateHostKey']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateHostKey']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.UpdateHostKey']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.UpdateHostKey']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceUpdateHostKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.UpdateHostKey'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceUpdateHostKey<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateHostKey']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateHostKey']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.UpdateHostKey']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.UpdateHostKey']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceUpdateHostKeyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceUpdateProfileMutationKey() {
  return [
    '#X-Amz-Target=TransferService.UpdateProfile',
    '/#X-Amz-Target=TransferService.UpdateProfile',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceUpdateProfileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.UpdateProfile']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.UpdateProfile']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceUpdateProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.UpdateProfile'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceUpdateProfile<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateProfile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateProfile']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.UpdateProfile']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.UpdateProfile']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceUpdateProfileMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceUpdateServerMutationKey() {
  return [
    '#X-Amz-Target=TransferService.UpdateServer',
    '/#X-Amz-Target=TransferService.UpdateServer',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceUpdateServerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateServer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateServer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.UpdateServer']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.UpdateServer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceUpdateServerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.UpdateServer'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceUpdateServer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateServer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateServer']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.UpdateServer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.UpdateServer']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceUpdateServerMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetTransferServiceUpdateUserMutationKey() {
  return [
    '#X-Amz-Target=TransferService.UpdateUser',
    '/#X-Amz-Target=TransferService.UpdateUser',
    'POST',
  ] as const
}

export function getPostXAmzTargetTransferServiceUpdateUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateUser']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=TransferService.UpdateUser']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=TransferService.UpdateUser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTransferServiceUpdateUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=TransferService.UpdateUser'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTransferServiceUpdateUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateUser']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=TransferService.UpdateUser']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=TransferService.UpdateUser']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=TransferService.UpdateUser']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetTransferServiceUpdateUserMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

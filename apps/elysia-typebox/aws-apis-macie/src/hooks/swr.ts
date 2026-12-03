import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetMacieServiceAssociateMemberAccountKey() {
  return ['#X-Amz-Target=MacieService.AssociateMemberAccount'] as const
}

export function getXAmzTargetMacieServiceAssociateS3ResourcesKey() {
  return ['#X-Amz-Target=MacieService.AssociateS3Resources'] as const
}

export function getXAmzTargetMacieServiceDisassociateMemberAccountKey() {
  return ['#X-Amz-Target=MacieService.DisassociateMemberAccount'] as const
}

export function getXAmzTargetMacieServiceDisassociateS3ResourcesKey() {
  return ['#X-Amz-Target=MacieService.DisassociateS3Resources'] as const
}

export function getXAmzTargetMacieServiceListMemberAccountsKey() {
  return ['#X-Amz-Target=MacieService.ListMemberAccounts'] as const
}

export function getXAmzTargetMacieServiceListS3ResourcesKey() {
  return ['#X-Amz-Target=MacieService.ListS3Resources'] as const
}

export function getXAmzTargetMacieServiceUpdateS3ResourcesKey() {
  return ['#X-Amz-Target=MacieService.UpdateS3Resources'] as const
}

export function getPostXAmzTargetMacieServiceAssociateMemberAccountKey() {
  return [
    '#X-Amz-Target=MacieService.AssociateMemberAccount',
    '/#X-Amz-Target=MacieService.AssociateMemberAccount',
    'POST',
  ] as const
}

export function usePostXAmzTargetMacieServiceAssociateMemberAccount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MacieService.AssociateMemberAccount']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MacieService.AssociateMemberAccount']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MacieService.AssociateMemberAccount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MacieService.AssociateMemberAccount']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMacieServiceAssociateMemberAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=MacieService.AssociateMemberAccount']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MacieService.AssociateMemberAccount']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MacieService.AssociateMemberAccount']['post']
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
              (typeof client)['#X-Amz-Target=MacieService.AssociateMemberAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MacieService.AssociateMemberAccount']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MacieService.AssociateMemberAccount'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMacieServiceAssociateS3ResourcesKey() {
  return [
    '#X-Amz-Target=MacieService.AssociateS3Resources',
    '/#X-Amz-Target=MacieService.AssociateS3Resources',
    'POST',
  ] as const
}

export function usePostXAmzTargetMacieServiceAssociateS3Resources<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MacieService.AssociateS3Resources']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MacieService.AssociateS3Resources']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MacieService.AssociateS3Resources']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MacieService.AssociateS3Resources']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMacieServiceAssociateS3ResourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=MacieService.AssociateS3Resources']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MacieService.AssociateS3Resources']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MacieService.AssociateS3Resources']['post']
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
              (typeof client)['#X-Amz-Target=MacieService.AssociateS3Resources']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MacieService.AssociateS3Resources']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MacieService.AssociateS3Resources'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMacieServiceDisassociateMemberAccountKey() {
  return [
    '#X-Amz-Target=MacieService.DisassociateMemberAccount',
    '/#X-Amz-Target=MacieService.DisassociateMemberAccount',
    'POST',
  ] as const
}

export function usePostXAmzTargetMacieServiceDisassociateMemberAccount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MacieService.DisassociateMemberAccount']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MacieService.DisassociateMemberAccount']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MacieService.DisassociateMemberAccount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MacieService.DisassociateMemberAccount']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMacieServiceDisassociateMemberAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=MacieService.DisassociateMemberAccount']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MacieService.DisassociateMemberAccount']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MacieService.DisassociateMemberAccount']['post']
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
              (typeof client)['#X-Amz-Target=MacieService.DisassociateMemberAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MacieService.DisassociateMemberAccount']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MacieService.DisassociateMemberAccount'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMacieServiceDisassociateS3ResourcesKey() {
  return [
    '#X-Amz-Target=MacieService.DisassociateS3Resources',
    '/#X-Amz-Target=MacieService.DisassociateS3Resources',
    'POST',
  ] as const
}

export function usePostXAmzTargetMacieServiceDisassociateS3Resources<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MacieService.DisassociateS3Resources']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=MacieService.DisassociateS3Resources']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=MacieService.DisassociateS3Resources']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MacieService.DisassociateS3Resources']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMacieServiceDisassociateS3ResourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=MacieService.DisassociateS3Resources']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MacieService.DisassociateS3Resources']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MacieService.DisassociateS3Resources']['post']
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
              (typeof client)['#X-Amz-Target=MacieService.DisassociateS3Resources']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MacieService.DisassociateS3Resources']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=MacieService.DisassociateS3Resources'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetMacieServiceListMemberAccountsKey() {
  return [
    '#X-Amz-Target=MacieService.ListMemberAccounts',
    '/#X-Amz-Target=MacieService.ListMemberAccounts',
    'POST',
  ] as const
}

export function usePostXAmzTargetMacieServiceListMemberAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MacieService.ListMemberAccounts']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=MacieService.ListMemberAccounts']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=MacieService.ListMemberAccounts']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MacieService.ListMemberAccounts']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMacieServiceListMemberAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=MacieService.ListMemberAccounts']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=MacieService.ListMemberAccounts']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MacieService.ListMemberAccounts']['post']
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
              (typeof client)['#X-Amz-Target=MacieService.ListMemberAccounts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MacieService.ListMemberAccounts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=MacieService.ListMemberAccounts'].post(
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

export function getPostXAmzTargetMacieServiceListS3ResourcesKey() {
  return [
    '#X-Amz-Target=MacieService.ListS3Resources',
    '/#X-Amz-Target=MacieService.ListS3Resources',
    'POST',
  ] as const
}

export function usePostXAmzTargetMacieServiceListS3Resources<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MacieService.ListS3Resources']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=MacieService.ListS3Resources']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=MacieService.ListS3Resources']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=MacieService.ListS3Resources']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMacieServiceListS3ResourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=MacieService.ListS3Resources']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=MacieService.ListS3Resources']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MacieService.ListS3Resources']['post']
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
              (typeof client)['#X-Amz-Target=MacieService.ListS3Resources']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MacieService.ListS3Resources']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=MacieService.ListS3Resources'].post(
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

export function getPostXAmzTargetMacieServiceUpdateS3ResourcesKey() {
  return [
    '#X-Amz-Target=MacieService.UpdateS3Resources',
    '/#X-Amz-Target=MacieService.UpdateS3Resources',
    'POST',
  ] as const
}

export function usePostXAmzTargetMacieServiceUpdateS3Resources<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=MacieService.UpdateS3Resources']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=MacieService.UpdateS3Resources']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=MacieService.UpdateS3Resources']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=MacieService.UpdateS3Resources']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetMacieServiceUpdateS3ResourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=MacieService.UpdateS3Resources']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=MacieService.UpdateS3Resources']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=MacieService.UpdateS3Resources']['post']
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
              (typeof client)['#X-Amz-Target=MacieService.UpdateS3Resources']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=MacieService.UpdateS3Resources']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=MacieService.UpdateS3Resources'].post(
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
